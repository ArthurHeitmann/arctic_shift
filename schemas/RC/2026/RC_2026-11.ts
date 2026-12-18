interface RedditComment {
	_meta?: {
		is_edited?: boolean, // 4445798/241114513 (1.84%)
		removal_type?: "deleted"|"removed"|"removed by reddit", // 1806081/241114513 (0.75%)
		retrieved_2nd_on: number,
		was_deleted_later?: boolean, // 1784533/241114513 (0.74%)
		was_initially_deleted?: boolean, // 22504/241114513 (0.01%)
	}, // 241114513/319243847 (75.53%)
	all_awardings: [],
	approved_at_utc: null,
	approved_by: null,
	archived: boolean,
	associated_award: null,
	author: string,
	author_flair_background_color: null|string,
	author_flair_css_class: null,
	author_flair_richtext: {
		a?: string, // 30354493/68291271 (44.45%)
		e: "text"|"emoji",
		t?: string, // 37936778/68291271 (55.55%)
		u?: string, // 30354493/68291271 (44.45%)
	}[],
	author_flair_template_id: null|string,
	author_flair_text: null|string,
	author_flair_text_color: null|"dark"|"light",
	author_flair_type: "text"|"richtext",
	author_fullname?: string, // 317874145/319243847 (99.57%)
	author_is_blocked: boolean,
	author_patreon_flair: boolean,
	author_premium: boolean,
	awarders: [],
	banned_at_utc: null,
	banned_by: null,
	body: string,
	can_gild: boolean,
	can_mod_post: boolean,
	collapsed: boolean,
	collapsed_because_crowd_control: null,
	collapsed_reason: null,
	collapsed_reason_code: null,
	comment_type: null,
	controversiality: number,
	created: number,
	created_utc: number,
	depth: number,
	distinguished: null|"moderator"|"admin",
	downs: number,
	edited: boolean|number,
	gilded: number,
	gildings: {
	},
	id: string,
	is_submitter: boolean,
	likes: null,
	link_author?: string|null, // 316787445/319243847 (99.23%)
	link_id: string,
	link_permalink?: string|null, // 316787445/319243847 (99.23%)
	link_title?: string, // 316787445/319243847 (99.23%)
	link_url?: string|null, // 316787445/319243847 (99.23%)
	locked: boolean,
	media_id?: null, // 11000753/319243847 (3.45%)
	media_metadata?: {
		[key: string]: {
			dashUrl?: string|null, // 180578/11003651 (1.64%)
			e: "Image"|"AnimatedImage"|"RedditVideo",
			hlsUrl?: string|null, // 180578/11003651 (1.64%)
			id: string,
			isGif?: boolean, // 180578/11003651 (1.64%)
			m?: "image/jpeg"|"image/gif"|"image/png"|"image/jpg"|"image/webp", // 10823073/11003651 (98.36%)
			p?: {
				u: string,
				x: number,
				y: number,
			}[], // 10823073/11003651 (98.36%)
			s?: {
				gif?: string, // 4425380/10823073 (40.89%)
				mp4?: string, // 4425331/10823073 (40.89%)
				u?: string|null, // 6397693/10823073 (59.11%)
				x: number|null,
				y: number|null,
			}, // 10823073/11003651 (98.36%)
			status: "valid"|"unprocessed"|"failed",
			x?: number|null, // 180578/11003651 (1.64%)
			y?: number|null, // 180578/11003651 (1.64%)
		},
	}, // 11000753/319243847 (3.45%)
	mod_note: null,
	mod_reason_by: null,
	mod_reason_title: null,
	mod_reports: [],
	name: string,
	no_follow: boolean,
	num_comments?: number, // 316787445/319243847 (99.23%)
	num_reports: null,
	over_18?: boolean, // 316787445/319243847 (99.23%)
	parent_id: string,
	permalink: string,
	profile_img: string|null,
	profile_over_18: boolean,
	quarantine?: boolean, // 316787445/319243847 (99.23%)
	removal_reason: null,
	replies: "",
	report_reasons: null,
	retrieved_on: number,
	saved: boolean,
	score: number,
	score_hidden: boolean,
	send_replies: boolean,
	stickied: boolean,
	subreddit: string,
	subreddit_id: string|null,
	subreddit_name_prefixed: string,
	subreddit_type: "public"|"restricted"|"user"|null,
	top_awarded_type: null,
	total_awards_received: number,
	treatment_tags: [],
	unrepliable_reason: null,
	ups: number,
	user_reports: [],
}