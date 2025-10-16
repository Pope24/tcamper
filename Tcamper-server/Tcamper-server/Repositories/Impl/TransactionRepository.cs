using Microsoft.EntityFrameworkCore;
using Tcamper_server.Entities;

namespace Tcamper_server.Repositories.Impl
{
    public class TransactionRepository : ITransactionRepository
    {
        private readonly TcamperDbContext _dbContext;
        public TransactionRepository(TcamperDbContext context)
        {
            _dbContext = context;
        }

        public async Task AddTransactionAsync(TransactionEntity entity)
        {
            await _dbContext.AddAsync(entity);
            await _dbContext.SaveChangesAsync();
        }

        public async Task<TransactionEntity> GetTransactionByCodeAsync(long code)
        {
            return await _dbContext.Transactions.FirstAsync(t => t.Code == code.ToString());
        }

        public async Task<IEnumerable<TransactionEntity>> GetTransactionsByUserIdAsync(string userId, string? search = "")
        {
            return await _dbContext.Transactions
                .Where(t => t.Code.Contains(search) && t.PayerId == userId)
                .Include(t => t.Payer)
                .ToListAsync();
        }

        public async Task<bool> IsExistTransactionAsync(long orderCode)
        {
            return await _dbContext.Transactions.AnyAsync(t => t.Code == orderCode.ToString());
        }

        public async Task UpdateTransactionAsync(TransactionEntity entity)
        {
            _dbContext.Transactions.Update(entity);
            await _dbContext.SaveChangesAsync();
        }
    }
}
