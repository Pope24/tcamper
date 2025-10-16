
using Net.payOS;
using Net.payOS.Types;
using System.Transactions;
using Tcamper_server.Entities;
using Tcamper_server.Enums;
using Tcamper_server.Helpers;
using Tcamper_server.Repositories;
using static Tcamper_server.Entities.TransactionEntity;

namespace Tcamper_server.Services.Impl
{
    public class PaymentService : IPaymentService
    {
        private readonly PayOS _payOS;
        private readonly ITransactionRepository _transactionRepository;

        public PaymentService(PayOS payOS, ITransactionRepository transactionRepository)
        {
            _payOS = payOS;
            _transactionRepository = transactionRepository;
        }
        public async Task<string> CreatePaymentLinkOS(string userId, string? bookingId, int type, decimal amount, string description)
        {
            var _orderCode = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
            var entity = new TransactionEntity
            {
                Id = Guid.NewGuid().ToString(),
                Code = _orderCode.ToString(),
                PayerId = userId,
                TypeTransaction = (ETypeTransaction)type,
                Status = EStatusTransaction.Pending,
                Total = amount,
                CreatedAt = DateTime.UtcNow,
                Metadata = new TransactionMetadata()
                {
                    BookingId = bookingId,
                }
            };
            await _transactionRepository.AddTransactionAsync(entity);
            var items = new List<ItemData>
            {
                new ItemData($"{type} {bookingId}", 1, (int)amount)
            };

            var paymentData = new PaymentData(
                orderCode: _orderCode,
                amount: (int)amount,
                description: $"{description}",
                items: items,
                cancelUrl: "http://localhost:3000",
                returnUrl: "http://localhost:3000"
            );

            var result = await _payOS.createPaymentLink(paymentData);

            return result.checkoutUrl;
        }
    }
}
