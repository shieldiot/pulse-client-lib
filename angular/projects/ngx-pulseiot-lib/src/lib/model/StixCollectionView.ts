
import { BaseEntity } from './BaseEntity';

// StixCollectionView is the safe-to-expose projection of StixCollection for
// the user-facing UI. Omits BearerTokenHash and TokenPrefix; includes a
// derived PublicUrl (built server-side from configured base URL + ApiRoot + Id).
export class StixCollectionView extends BaseEntity {

	// 
	public accountId: string;

	// 
	public title: string;

	// 
	public description: string;

	// 
	public mediaTypes: string[];

	// 
	public apiRoot: string;

	// 
	public publicUrl: string;

}

// New empty instance
export function NewStixCollectionView() : StixCollectionView {
	let result : StixCollectionView = new StixCollectionView();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.title = '';
	result.description = '';
	result.mediaTypes = [];
	result.apiRoot = '';
	result.publicUrl = '';
	return result;
}


