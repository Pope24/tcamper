using Tcamper_server.Entities;

namespace Tcamper_server.Services
{
    public interface ITransactionService
    {
        Task<TransactionEntity> GetTransactionByCodeAsync(long code);
        Task<IEnumerable<TransactionEntity>> GetTransactionsByUserIdAsync(string userId, string? search = "");
    }
}
