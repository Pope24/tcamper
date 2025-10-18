using Tcamper_server.Entities;
using Tcamper_server.Repositories;

namespace Tcamper_server.Services.Impl
{
    public class TransactionService : ITransactionService
    {
        private readonly ITransactionRepository transactionRepository;

        public TransactionService(ITransactionRepository _transactionRepository)
        {
            this.transactionRepository = _transactionRepository;
        }

        public async Task<TransactionEntity> GetTransactionByCodeAsync(long code)
        {
            return await transactionRepository.GetTransactionByCodeAsync(code);
        }

        public async Task<IEnumerable<TransactionEntity>> GetTransactionsByUserIdAsync(string userId, string? search = "")
        {
            return await transactionRepository.GetTransactionsByUserIdAsync(userId, search);
        }
    }
}
