using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json;

namespace Tcamper_server.Bases
{
    public class BaseEntity
    {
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
    }
}
