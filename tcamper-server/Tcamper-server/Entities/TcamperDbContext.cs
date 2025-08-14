using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;
using Tcamper_server.Enums;

namespace Tcamper_server.Entities
{
    public class TcamperDbContext : IdentityDbContext<UserEntity>
    {
        public TcamperDbContext()
        {
        }

        public TcamperDbContext(DbContextOptions<TcamperDbContext> options)
        : base(options) { }

        public DbSet<BookingEntity> Bookings { get; set; }
        public DbSet<TransactionEntity> Transactions { get; set; }
        public DbSet<TicketEntity> Tickets { get; set; }
        public DbSet<FeedbackEntity> Feedbacks { get; set; }
        public DbSet<ConcertEntity> Concerts { get; set; }
        public DbSet<ComplaintEntity> Complaints { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<BookingEntity>()
                .HasOne(b => b.Camper)
                .WithMany(u => u.CamperBookings)
                .HasForeignKey(b => b.CamperId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<BookingEntity>()
                .HasOne(b => b.Orderer)
                .WithMany(u => u.OrdererBookings)
                .HasForeignKey(b => b.OrdererId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<FeedbackEntity>()
                .HasOne(f => f.Feedbacker)
                .WithMany(u => u.Feedbacks)
                .HasForeignKey(f => f.FeedbackerId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<FeedbackEntity>()
                .HasOne(f => f.Respondent)
                .WithMany()
                .HasForeignKey(f => f.RespondentId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<ComplaintEntity>()
                .HasOne(c => c.Complainer)
                .WithMany(u => u.Complaints)
                .HasForeignKey(c => c.ComplainerId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<ComplaintEntity>()
                .HasOne(c => c.AccusedUser)
                .WithMany()
                .HasForeignKey(c => c.AccusedUserId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<ConcertEntity>()
                .Property(e => e.Regulations)
                .HasColumnType("jsonb")
                .HasConversion(
                    v => JsonSerializer.Serialize(v, (JsonSerializerOptions)null),
                    v => JsonSerializer.Deserialize<List<ERegulation>>(v, (JsonSerializerOptions)null)
                );
        }
    }
}
