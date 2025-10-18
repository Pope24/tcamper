using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json;
using Tcamper_server.Entities;
using Tcamper_server.Enums;

namespace Tcamper_server.Models
{
    public class UserModel
    {
        public string Id { get; set; }
        public string DisplayName { get; set; }
        public EUserStatus Status { get; set; } = EUserStatus.Inactive;
        public string Email { get; set; }
        public string StatusName { get; set; }
        public ERole Role { get; set; }
        public string RoleName { get; set; }
        public decimal Balance { get; set; } = 0;
        public string Avatar { get; set; } = "https://static.vecteezy.com/system/resources/previews/009/734/564/non_2x/default-avatar-profile-icon-of-social-media-user-vector.jpg";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow.AddHours(7);
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow.AddHours(7);
        public string? MetadataJson { get; set; }

        [NotMapped]
        public Dictionary<string, object>? Metadata
        {
            get => MetadataJson == null
                ? null
                : JsonSerializer.Deserialize<Dictionary<string, object>>(MetadataJson);
            set => MetadataJson = JsonSerializer.Serialize(value);
        }
        public ICollection<BookingEntity>? CamperBookings { get; set; }
        public ICollection<BookingEntity>? OrdererBookings { get; set; }
        public ICollection<TransactionEntity>? Transactions { get; set; }
        public ICollection<ComplaintEntity>? Complaints { get; set; }
        public ICollection<FeedbackEntity>? Feedbacks { get; set; }
    }
}
