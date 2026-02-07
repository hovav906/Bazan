using Backend.Models;
using System.ComponentModel.DataAnnotations;

namespace Backend.DTOs
{
    public class EquipmentDtos
    {
        public record EquipmentReadDto(
            int EquipmentID,
            string EquipmentName,
            string SerialNumber,
            string CategoryName,
            int CategoryId,
            string LocationName,
            int LocationId,
            DateTime PurchaseDate,
            STATUS Status
        );

        public record EquipmentCreateUpdateDto(
            [Required(ErrorMessage = "Equipment name is mandatory")]
            [StringLength(200, MinimumLength = 3, ErrorMessage = "Name must be between 3 and 200 characters")]
            string EquipmentName,

            [Required]
            [RegularExpression(@"^[A-Z]{2}-\d{4}$", ErrorMessage = "Serial must follow format: XX-0000")]
            string SerialNumber,

            [Range(1, int.MaxValue, ErrorMessage = "Please select a valid Category")]
            int CategoryId,

            [Range(1, int.MaxValue, ErrorMessage = "Please select a valid Location")]
            int LocationId,

            [Required]
            DateTime PurchaseDate,

            [Required]
            [EnumDataType(typeof(STATUS), ErrorMessage = "Invalid Status. Allowed: Active, InActive, Broken, OutDated")]
            STATUS Status
        );
    }
}
