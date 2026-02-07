using System.ComponentModel;
using System.ComponentModel.DataAnnotations;

namespace Backend.Models
{
    public enum STATUS
    {
        [Display(Name = "Active")]
        [Description("The equipment is currently in use.")]
        Active,

        [Display(Name = "In-Active")]
        [Description("The equipment is stored and not in use.")]
        InActive,

        [Display(Name = "Broken / Damaged")]
        [Description("The equipment requires repair.")]
        Broken,

        [Display(Name = "Outdated / Retired")]
        [Description("The equipment is obsolete.")]
        OutDated
    }

    public class Equipment
    {
        public int EquipmentId { get; set; }
        public required string EquipmentName { get; set; }
        public required string SerialNumber { get; set; }
        public int CategoryId { get; set; }
        public int LocationId { get; set; }
        public DateTime PurchaseDate { get; set; }
        public STATUS Status { get; set; }
        public Category? Category { get; set; }
        public Location? Location { get; set; }
    }
}
