using Tcamper_server.Entities;

namespace Tcamper_server.Repositories
{
    public interface ITransactionRepository
    {
        Task AddTransactionAsync(TransactionEntity entity);
        Task<bool> IsExistTransactionAsync(long orderCode);
        Task<TransactionEntity> GetTransactionByCodeAsync(long code);
        Task UpdateTransactionAsync(TransactionEntity entity);
        Task<IEnumerable<TransactionEntity>> GetTransactionsByUserIdAsync(string userId, string? search = "");
    }
}
