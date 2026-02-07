using Backend.DTOs;
using Backend.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Threading.Tasks;
using static Backend.DTOs.EquipmentDtos;

namespace Backend
{
    public interface IEquipmentService
    {
        public Task<IEnumerable<EquipmentReadDto>?> GetAllAsync(int page, int pageSize);
        public Task<IEnumerable<EquipmentReadDto>?> SearchAsync (string? name, int? category, DateTime? date);
        public Task<EquipmentReadDto?> CreateAsync(EquipmentCreateUpdateDto dto);
        public Task<EquipmentReadDto?> GetByIdAsync(int id);
        public Task<bool> UpdateAsync(int id, EquipmentCreateUpdateDto dto);
        public Task<bool> DeleteAsync(int id);
        public Task<IEnumerable<EquipmentReadDto>?> GetByCategoryAsync(int categoryId);
    }

    public class EquipmentService : IEquipmentService
    {
        private readonly AppDbContext _context;
        private readonly ILogger<EquipmentService> _logger;
        private static EquipmentReadDto MapToDto(Equipment e) =>
            new(e.EquipmentId, e.EquipmentName, e.SerialNumber,
                e.Category?.CategoryName ?? "N/A", e.CategoryId,
                e.Location?.LocationName ?? "N/A", e.LocationId,
                e.PurchaseDate, e.Status);

        public EquipmentService(AppDbContext context, ILogger<EquipmentService> logger)
        {
            _context = context;
            _logger = logger;
        }
        public async Task<IEnumerable<EquipmentReadDto>?> GetAllAsync(int page, int pageSize)
        {
            _logger.LogInformation("Fetching page {Page} of equipment", page);
            try
            {
                return await _context.Equipments
                .Include(e => e.Category)
                .Include(e => e.Location)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(e => MapToDto(e))
                .ToListAsync();
            }
            catch (Exception ex)
            {
                _logger.LogError(message: ex.Message);
                return null;
            }
            
        }

        public async Task<IEnumerable<EquipmentReadDto>?> SearchAsync(string? name, int? category, DateTime? date)
        {
            try
            {
                var query = _context.Equipments
                .Include(e => e.Category)
                .Include(e => e.Location)
                .AsQueryable();

                if (!string.IsNullOrEmpty(name))
                    query = query.Where(e => e.EquipmentName != null && e.EquipmentName.ToLower().Contains(name.ToLower()));

                if (category != null)
                    query = query.Where(e => e.Category!.CategoryID == category);

                if (date.HasValue)
                    query = query.Where(e => e.PurchaseDate.Date == date.Value.Date);

                return await query.Select(e => MapToDto(e)).ToListAsync();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.Message);
                return null;
            }
            
        }

        public async Task<EquipmentReadDto?> CreateAsync(EquipmentCreateUpdateDto dto)
        {
            try
            {
                var equipment = new Equipment
                {
                    EquipmentName = dto.EquipmentName,
                    SerialNumber = dto.SerialNumber,
                    CategoryId = dto.CategoryId,
                    LocationId = dto.LocationId,
                    PurchaseDate = dto.PurchaseDate,
                    Status = dto.Status
                };

                _context.Equipments.Add(equipment);
                await _context.SaveChangesAsync();

                await _context.Entry(equipment).Reference(e => e.Category).LoadAsync();
                await _context.Entry(equipment).Reference(e => e.Location).LoadAsync();

                return MapToDto(equipment);
            }
            catch (Exception ex)
            {
                _logger?.LogError(ex.Message);
                return null;
            }
            
        }

        public async Task<EquipmentReadDto?> GetByIdAsync(int id)
        {
            try
            {
                var equipment = await _context.Equipments
                .Include(e => e.Category)
                .Include(e => e.Location)
                .FirstOrDefaultAsync(e => e.EquipmentId == id);

                return equipment == null ? null : MapToDto(equipment);
            } 
            catch (Exception ex)
            {
                _logger.LogError(ex.Message);
                return null;
            }
            
        }

        public async Task<bool> UpdateAsync(int id, EquipmentCreateUpdateDto dto)
        {
            try
            {
                var existingEquipment = await _context.Equipments.FindAsync(id);

                if (existingEquipment == null)
                {
                    _logger.LogWarning("Update failed: Equipment with ID {Id} not found.", id);
                    return false;
                }

                existingEquipment.EquipmentName = dto.EquipmentName;
                existingEquipment.SerialNumber = dto.SerialNumber;
                existingEquipment.CategoryId = dto.CategoryId;
                existingEquipment.LocationId = dto.LocationId;
                existingEquipment.PurchaseDate = dto.PurchaseDate;
                existingEquipment.Status = dto.Status;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.Message);
                return false;
            }

            try
            {
                await _context.SaveChangesAsync();
                return true;
            }
            catch (DbUpdateException ex)
            {
                _logger.LogError(ex, "Database error occurred while updating Equipment ID {Id}", id);
                return false;
            }
        }

        public async Task<bool> DeleteAsync(int id)
        {
            try
            {
                var equipment = await _context.Equipments.FindAsync(id);

                if (equipment == null)
                {
                    _logger.LogWarning("Delete failed: Equipment with ID {Id} not found.", id);
                    return false;
                }

                _context.Equipments.Remove(equipment);
                await _context.SaveChangesAsync();

                _logger.LogInformation("Equipment ID {Id} was successfully deleted.", id);
                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.Message);
                return false;
            }
            
        }

        public async Task<IEnumerable<EquipmentReadDto>?> GetByCategoryAsync(int categoryId)
        {
            try
            {
                return await _context.Equipments
                .Include(e => e.Category)
                .Include(e => e.Location)
                .Where(e => e.CategoryId == categoryId)
                .Select(e => MapToDto(e))
                .ToListAsync();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.Message);
                return null;
            }
            
        }
    }
}
