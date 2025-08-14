using Tcamper_server.Entities;

namespace Tcamper_server.Repositories
{
    public interface IConcertRepository
    {
        Task<IEnumerable<ConcertEntity>> GetConcertsAsync();
        Task<ConcertEntity?> GetConcertByIdAsync(string id);
        Task<bool> AddConcertAsync(ConcertEntity entity);
    }
}
