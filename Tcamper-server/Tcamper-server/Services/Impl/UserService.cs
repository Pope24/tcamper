using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;
using Tcamper_server.Entities;
using Tcamper_server.Models;

namespace Tcamper_server.Services.Impl
{
    public class UserService : IUserService
    {
        private readonly IMapper _mapper;
        private readonly UserManager<UserEntity> userManager;

        public UserService(IMapper mapper, UserManager<UserEntity> userManager)
        {
            _mapper = mapper;
            this.userManager = userManager;
        }

        public async Task<IEnumerable<UserModel>> GetAllCamperAsync()
        {
            var entities = await userManager.Users.Where(u => u.Role == Enums.ERole.Camper).ToListAsync();
            return _mapper.Map<IEnumerable<UserModel>>(entities);
        }

        public async Task<UserModel> GetUserByIdAsync(string id)
        {
            var entity = await userManager.Users.FirstOrDefaultAsync(u => u.Id == id);
            return _mapper.Map<UserModel>(entity);
        }
    }
}
