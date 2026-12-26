import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, HasManyRepositoryFactory} from '@loopback/repository';
import {MysqlDsDataSource} from '../datasources';
import {User, UserRelations, Asset} from '../models';
import {AssetRepository} from './asset.repository';

export class UserRepository extends DefaultCrudRepository<
  User,
  typeof User.prototype.userId,
  UserRelations
> {

  public readonly assets: HasManyRepositoryFactory<Asset, typeof User.prototype.userId>;

  constructor(
    @inject('datasources.mysqlDs') dataSource: MysqlDsDataSource, @repository.getter('AssetRepository') protected assetRepositoryGetter: Getter<AssetRepository>,
  ) {
    super(User, dataSource);
    this.assets = this.createHasManyRepositoryFactoryFor('assets', assetRepositoryGetter,);
    this.registerInclusionResolver('assets', this.assets.inclusionResolver);
  }
}
