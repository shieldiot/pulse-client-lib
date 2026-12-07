
import { BaseEntity } from './BaseEntity';

// Image stores a small base64 picture (such as: user avatar, account logo, etc) or URI (for large pictures) in the database
// The id of the image is the entity id
export class Image extends BaseEntity {

	// Image content URL (starts with http) or embedded image (base64) 
	public content: string;

	// Image content Mime Type 
	public contentType: string;

}

// New empty instance
export function NewImage() : Image {
	let result : Image = new Image();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.content = '';
	result.contentType = '';
	return result;
}


