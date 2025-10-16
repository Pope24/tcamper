using Tcamper_server.Entities;
using Tcamper_server.Models;

namespace Tcamper_server.Services
{
    public interface IUserService
    {
        public Task<IEnumerable<UserModel>> GetAllCamperAsync();
        public Task<UserModel> GetUserByIdAsync(string id);
    }
}
