using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using static Backend.DTOs.EquipmentDtos;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EquipmentController : Controller
    {
        private readonly IEquipmentService _service;
        private readonly ILogger<EquipmentController> _logger;

        public EquipmentController(IEquipmentService service, ILogger<EquipmentController> logger)
        {
            _service = service;
            _logger = logger;
        }

        /// <summary>
        /// Retrieves a paginated list of all equipment.
        /// </summary>
        /// <response code="200">Returns the list of equipment.</response>
        /// <response code="404">If no equipment matches the query.</response>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<IEnumerable<EquipmentReadDto>>> GetAll([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
        {
            var result = await _service.GetAllAsync(page, pageSize);
            if (result == null) return Problem("An unexpected error occurred while retrieving data.");
            return result.Any() ? Ok(result) : NotFound("No equipment found for the requested page.");
        }

        /// <summary>
        /// Retrieves a specific equipment item by its unique ID.
        /// </summary>
        /// <param name="id">The unique integer ID of the equipment.</param>
        /// <response code="200">Returns the requested equipment item.</response>
        /// <response code="404">If the equipment with the given ID does not exist.</response>
        [HttpGet("{id}")]
        public async Task<ActionResult<EquipmentReadDto>> GetById(int id)
        {
            var result = await _service.GetByIdAsync(id);
            return result != null ? Ok(result) : NotFound($"Equipment with ID {id} was not found.");
        }

        /// <summary>
        /// Searches for equipment based on name, category name, or purchase date.
        /// </summary>
        /// <param name="name">Optional: Partial or full name of the equipment.</param>
        /// <param name="category">Optional: The id of the category.</param>
        /// <param name="date">Optional: The specific purchase date to filter by.</param>
        /// <response code="200">Returns a list of equipment matching the search criteria.</response>
        /// <response code="500">If an internal server error occurs.</response>
        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<EquipmentReadDto>>> Search(
            [FromQuery] string? name, [FromQuery] int? category, [FromQuery] DateTime? date)
        {
            var result = await _service.SearchAsync(name, category, date);
            if (result == null) return Problem("An unexpected error occurred while retrieving data.");
            return result.Any() ? Ok(result) : NotFound("Could not find any data for the requested filter.");
        }

        /// <summary>
        /// Retrieves all equipment belonging to a specific category.
        /// </summary>
        /// <param name="categoryId">The unique ID of the category.</param>
        /// <response code="200">Returns a list of equipment for the category.</response>
        /// <response code="404">If the category is not found or empty.</response>
        [HttpGet("category/{categoryId}")]
        public async Task<ActionResult<IEnumerable<EquipmentReadDto>>> GetByCategory(int categoryId)
        {
            var result = await _service.GetByCategoryAsync(categoryId);
            if (result == null) return Problem("An unexpected error occurred while retrieving data.");
            return result.Any() ? Ok(result) : NotFound("Could not find any data for the requested category.");
        }

        /// <summary>
        /// Creates a new equipment record.
        /// </summary>
        /// <param name="dto">Equipment data. Status must be one of: Active, InActive, Broken, OutDated.</param>
        /// <response code="201">Created successfully.</response>
        /// <response code="400">Validation failed (e.g., invalid Status or empty name).</response>
        [HttpPost]
        public async Task<ActionResult<EquipmentReadDto>> Create(EquipmentCreateUpdateDto dto)
        {
            var result = await _service.CreateAsync(dto);
            if (result == null) return Problem("Could not create the equipment record.");
            return CreatedAtAction(nameof(GetById), new { id = result.EquipmentID }, result);
        }

        /// <summary>
        /// Updates an existing equipment record.
        /// </summary>
        /// <param name="id">The ID of the equipment to update.</param>
        /// <param name="dto">Equipment data. Status must be one of: Active, InActive, Broken, OutDated.</param>
        /// <response code="204">Update successful, no content returned.</response>
        /// <response code="404">If the equipment to update was not found.</response>
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, EquipmentCreateUpdateDto dto)
        {
            var success = await _service.UpdateAsync(id, dto);
            return success ? NoContent() : NotFound($"Cannot update: Equipment with ID {id} not found.");
        }

        /// <summary>
        /// Deletes a specific equipment record.
        /// </summary>
        /// <param name="id">The ID of the equipment to delete.</param>
        /// <response code="204">Deletion successful.</response>
        /// <response code="404">If the equipment was not found.</response>
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            return success ? NoContent() : NotFound($"Cannot delete: Equipment with ID {id} not found.");
        }

    }
}
