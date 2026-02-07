using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend
{
    public class AppDbContext: DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Equipment> Equipments { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Location> Locations { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Equipment Configuration
            modelBuilder.Entity<Equipment>(entity =>
            {
                entity.ToTable("Equipment"); // Ensuring table name match
                entity.HasKey(e => e.EquipmentId);

                // Requirement: Serial Number must be Unique
                entity.HasIndex(e => e.SerialNumber).IsUnique();

                entity.Property(e => e.EquipmentName).IsRequired().HasMaxLength(200);
                entity.Property(e => e.Status).IsRequired().HasMaxLength(50).HasConversion<string>();

                // Relationships (FKs)
                entity.HasOne(e => e.Category)
                    .WithMany(c => c.Equipments)
                    .HasForeignKey(e => e.CategoryId)
                    .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(e => e.Location)
                    .WithMany(l => l.Equipments)
                    .HasForeignKey(e => e.LocationId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Categories Configuration
            modelBuilder.Entity<Category>(entity =>
            {
                entity.ToTable("Categories");
                entity.HasKey(c => c.CategoryID);
                entity.Property(c => c.CategoryName).IsRequired().HasMaxLength(100);
            });

            // Locations Configuration
            modelBuilder.Entity<Location>(entity =>
            {
                entity.ToTable("Locations");
                entity.HasKey(l => l.LocationID);
                entity.Property(l => l.LocationName).IsRequired().HasMaxLength(100);
            });
        }
    }
}