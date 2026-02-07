namespace Backend.Models
{
    public class Location
    {
        public int LocationID { get; set; }
        public string LocationName { get; set; } = string.Empty;
        public string? Building { get; set; }
        public int Floor { get; set; }
        public ICollection<Equipment> Equipments { get; set; } = new List<Equipment>();
    }
}