class Brand {
	constructor({ id, name, slug, country, created_at, media_url }) {
		this.id = id;
		this.name = name;
		this.slug = slug;
		this.country = country;
		this.created_at = created_at;
		this.media_url = media_url;
	}
}
module.exports = Brand;

