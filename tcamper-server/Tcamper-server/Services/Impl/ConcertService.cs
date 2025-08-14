using AutoMapper;
using System;
using Tcamper_server.Entities;
using Tcamper_server.Models;
using Tcamper_server.Repositories;

namespace Tcamper_server.Services.Impl
{
    public class ConcertService : IConcertService
    {
        private readonly IMapper _mapper;
        private readonly IConcertRepository _concertRepository;

        public ConcertService(IMapper mapper, IConcertRepository concertRepository)
        {
            _mapper = mapper;
            _concertRepository = concertRepository;
        }

        public async Task<ConcertEntity?> AddConcertAsync(ConcertModel model)
        {
            var entity = _mapper.Map<ConcertEntity>(model);
            entity.Id = Guid.NewGuid().ToString();

            var isAdded = await _concertRepository.AddConcertAsync(entity);
            return isAdded ? entity : null;
        }

        public async Task<ConcertModel?> GetConcertByIdAsync(string id)
        {
            var entity = await _concertRepository.GetConcertByIdAsync(id);
            return entity != null ? _mapper.Map<ConcertModel>(entity) : null;

        }

        public async Task<IEnumerable<ConcertModel>> GetConcertsAsync()
        {
            var entities = await _concertRepository.GetConcertsAsync();
            return _mapper.Map<IEnumerable<ConcertModel>>(entities);
        }
    }
}
