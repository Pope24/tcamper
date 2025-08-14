using Tcamper_server.Entities;
using Tcamper_server.Models;

namespace Tcamper_server.Services
{
    public interface IConcertService
    {
        Task<IEnumerable<ConcertModel>> GetConcertsAsync();
        Task<ConcertModel?> GetConcertByIdAsync(string id);
        Task<ConcertEntity?> AddConcertAsync(ConcertModel model);
    }
}
