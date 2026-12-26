import {
  repository,
} from '@loopback/repository';
import {
  param,
  get,
  getModelSchemaRef,
} from '@loopback/rest';
import {
  Asset,
  User,
} from '../models';
import {AssetRepository} from '../repositories';

export class AssetUserController {
  constructor(
    @repository(AssetRepository)
    public assetRepository: AssetRepository,
  ) { }

  @get('/assets/{id}/user', {
    responses: {
      '200': {
        description: 'User belonging to Asset',
        content: {
          'application/json': {
            schema: getModelSchemaRef(User),
          },
        },
      },
    },
  })
  async getUser(
    @param.path.number('id') id: typeof Asset.prototype.assetId,
  ): Promise<User> {
    return this.assetRepository.user(id);
  }
}
