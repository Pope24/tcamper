using Microsoft.EntityFrameworkCore;
using Tcamper_server.Entities;

namespace Tcamper_server.Repositories.Impl
{
    public class ConcertRepository : IConcertRepository
    {
        private readonly TcamperDbContext _dbContext;

        public ConcertRepository(TcamperDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<bool> AddConcertAsync(ConcertEntity entity)
        {
            await _dbContext.AddAsync(entity);
            int rowUpdated = await _dbContext.SaveChangesAsync();
            return rowUpdated > 0;
        }

        public async Task<ConcertEntity?> GetConcertByIdAsync(string id)
        {
            return await _dbContext.Concerts
                .AsNoTracking()
                .Include(c => c.Tickets)
                .FirstOrDefaultAsync(c => c.Id == id);
        }

        public async Task<IEnumerable<ConcertEntity>> GetConcertsAsync()
        {
            return await _dbContext.Concerts
                .AsNoTracking()
                .Include(c => c.Tickets)
                .ToListAsync();
        }
    }
}
