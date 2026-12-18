interface RedditPost {
	_meta?: {
		edited_title?: string, // 2815694/35383767 (7.96%)
		is_edited?: boolean, // 2039885/35383767 (5.77%)
		removal_type?: "reddit"|"moderator"|"automod_filtered"|"content_takedown"|"deleted"|"author"|"copyright_takedown"|"community_ops", // 4746750/35383767 (13.42%)
		retrieved_2nd_on: number,
		was_deleted_later?: boolean, // 3964503/35383767 (11.20%)
		was_initially_deleted?: boolean, // 782264/35383767 (2.21%)
	}, // 35383767/40414265 (87.55%)
	all_awardings: [],
	allow_live_comments: boolean,
	approved_at_utc: null,
	approved_by: null,
	archived: boolean,
	author: string,
	author_flair_background_color: null|string,
	author_flair_css_class: null,
	author_flair_richtext: {
		a?: string, // 1083885/2852659 (38.00%)
		e: "text"|"emoji",
		t?: string, // 1768774/2852659 (62.00%)
		u?: string, // 1083885/2852659 (38.00%)
	}[],
	author_flair_template_id: null|string,
	author_flair_text: null|string,
	author_flair_text_color: null|"dark"|"light",
	author_flair_type: "text"|"richtext",
	author_fullname: string,
	author_is_blocked: boolean,
	author_patreon_flair: boolean,
	author_premium: boolean,
	awarders: [],
	banned_at_utc: null,
	banned_by: null,
	can_gild: boolean,
	can_mod_post: boolean,
	category: null,
	clicked: boolean,
	content_categories: null,
	contest_mode: boolean,
	created: number,
	created_utc: number,
	crosspost_parent?: string, // 4336976/40414265 (10.73%)
	crosspost_parent_list?: {
		all_awardings: [],
		allow_live_comments: boolean,
		approved_at_utc: null,
		approved_by: null,
		archived: boolean,
		author: string|null,
		author_flair_background_color: null|string,
		author_flair_css_class: null,
		author_flair_richtext: {
			a?: string, // 99441/257073 (38.68%)
			e: "text"|"emoji",
			t?: string, // 157632/257073 (61.32%)
			u?: string, // 99441/257073 (38.68%)
		}[],
		author_flair_template_id: null|string,
		author_flair_text: null|string,
		author_flair_text_color: null|"dark"|"light",
		author_flair_type: "text"|"richtext",
		author_fullname?: string, // 4334660/4336976 (99.95%)
		author_is_blocked: boolean,
		author_patreon_flair: boolean,
		author_premium: boolean,
		awarders: [],
		banned_at_utc: null,
		banned_by: null,
		can_gild: boolean,
		can_mod_post: boolean,
		category: null,
		clicked: boolean,
		content_categories: null,
		contest_mode: boolean,
		created: number,
		created_utc: number,
		discussion_type: null,
		distinguished: null|"moderator"|"admin",
		domain: string,
		downs: number,
		edited: boolean|number,
		gallery_data?: {
			items: {
				caption?: string, // 30371/5570661 (0.55%)
				id: number,
				is_deleted: boolean,
				media_id: string,
			}[],
		}, // 950381/4336976 (21.91%)
		gilded: number,
		gildings: {
		},
		hidden: boolean,
		hide_score: boolean,
		id: string,
		is_created_from_ads_ui: boolean,
		is_crosspostable: boolean,
		is_gallery?: boolean, // 950382/4336976 (21.91%)
		is_meta: boolean,
		is_original_content: boolean,
		is_reddit_media_domain: boolean,
		is_robot_indexable: boolean,
		is_self: boolean,
		is_video: boolean,
		likes: null,
		link_flair_background_color: string,
		link_flair_css_class: null,
		link_flair_richtext: {
			a?: string, // 133899/869640 (15.40%)
			e: "text"|"emoji",
			t?: string, // 735741/869640 (84.60%)
			u?: string, // 133899/869640 (15.40%)
		}[],
		link_flair_template_id?: string, // 2006359/4336976 (46.26%)
		link_flair_text: null|string,
		link_flair_text_color: "dark"|"light",
		link_flair_type: "text"|"richtext",
		locked: boolean,
		media: null|{
			oembed?: {
				author_name?: string, // 69934/498953 (14.02%)
				author_url?: string, // 69933/498953 (14.02%)
				height: number,
				html: string,
				provider_name: string,
				provider_url: string,
				thumbnail_height?: number, // 498557/498953 (99.92%)
				thumbnail_url?: string, // 498557/498953 (99.92%)
				thumbnail_width?: number, // 498557/498953 (99.92%)
				title?: string, // 498874/498953 (99.98%)
				type: "video",
				version: "1.0",
				width: number,
			}, // 498953/775660 (64.33%)
			reddit_video?: {
				bitrate_kbps: null,
				dash_url: string|null,
				duration: number|null,
				fallback_url: string,
				has_audio: null,
				height: number,
				hls_url: string|null,
				is_gif: boolean,
				scrubber_media_url: string|null,
				transcoding_status: "completed",
				width: number,
			}, // 276707/775660 (35.67%)
			type?: "redgifs.com"|"youtube.com"|"streamable.com"|"tiktok.com"|"vimeo.com"|"odysee.com"|"medal.tv"|"tenor.com"|"gfycat.com"|"sudomemo.net"|"flickr.com"|"sendvid.com"|"rave.dj", // 498953/775660 (64.33%)
		},
		media_embed: {
			content?: string, // 498953/4336976 (11.50%)
			height?: number, // 498953/4336976 (11.50%)
			scrolling?: boolean, // 498953/4336976 (11.50%)
			width?: number, // 498953/4336976 (11.50%)
		},
		media_metadata?: {
			[key: string]: {
				dashUrl?: string|null, // 2684/5636842 (0.05%)
				e: "Image"|"AnimatedImage"|"RedditVideo",
				hlsUrl?: string|null, // 2684/5636842 (0.05%)
				id: string,
				isGif?: boolean, // 2684/5636842 (0.05%)
				m?: "image/jpeg"|"image/png"|"image/jpg"|"image/gif"|"image/webp", // 5634158/5636842 (99.95%)
				p?: {
					u: string,
					x: number,
					y: number,
				}[], // 5634158/5636842 (99.95%)
				s?: {
					gif?: string, // 279223/5634158 (4.96%)
					u?: string|null, // 5354935/5634158 (95.04%)
					x: number|null,
					y: number|null,
				}, // 5634158/5636842 (99.95%)
				status: "valid"|"unprocessed"|"failed",
				x?: number|null, // 2684/5636842 (0.05%)
				y?: number|null, // 2684/5636842 (0.05%)
			},
		}, // 983767/4336976 (22.68%)
		media_only: boolean,
		mod_note: null,
		mod_reason_by: null,
		mod_reason_title: null,
		mod_reports: [],
		name: string,
		no_follow: boolean,
		num_comments: number,
		num_crossposts: number,
		num_reports: null,
		outbound_link?: {
			created: null,
			expiration: null|number,
			url: string,
		}, // 2961818/4336976 (68.29%)
		over_18: boolean,
		permalink: string,
		pinned: boolean,
		poll_data?: {
			is_prediction: boolean,
			options: {
				id: string,
				text: string,
			}[],
			prediction_status: null,
			resolved_option_id: null,
			total_stake_amount: null,
			total_vote_count: null|number,
			tournament_id: null,
			user_selection: null,
			user_won_amount: null,
			vote_updates_remained: null,
			voting_end_timestamp: number,
		}, // 3912/4336976 (0.09%)
		post_hint?: "image"|"rich:video"|"hosted:video"|"link"|"video", // 2011436/4336976 (46.38%)
		preview?: {
			enabled?: boolean, // 2062006/2062177 (99.99%)
			images: {
				id: string,
				resolutions: {
					height: number,
					url: string,
					width: number,
				}[],
				source: {
					height: number,
					url: string,
					width: number,
				},
				variants: {
					nsfw?: {
						resolutions: {
							height: number,
							url: string,
							width: number,
						}[],
						source: {
							height: number,
							url: string,
							width: number,
						},
					}, // 990764/2062177 (48.04%)
					obfuscated?: {
						resolutions: {
							height: number,
							url: string,
							width: number,
						}[],
						source: {
							height: number,
							url: string,
							width: number,
						},
					}, // 990764/2062177 (48.04%)
				},
			}[],
			reddit_video_preview?: {
				bitrate_kbps: null,
				dash_url: string,
				duration: number,
				fallback_url: string,
				has_audio: boolean|null,
				height: number,
				hls_url: string,
				is_gif: boolean,
				scrubber_media_url: string,
				transcoding_status: "completed",
				width: number,
			}, // 425867/2062177 (20.65%)
		}, // 2062177/4336976 (47.55%)
		pwls: null|number,
		quarantine: boolean,
		removal_reason: null,
		removed_by: null,
		removed_by_category: null|"reddit"|"deleted"|"content_takedown"|"moderator"|"automod_filtered"|"author"|"copyright_takedown",
		report_reasons: null,
		retrieved_on: number,
		saved: boolean,
		score: number,
		secure_media: null|{
			oembed?: {
				author_name?: string, // 69934/498953 (14.02%)
				author_url?: string, // 69933/498953 (14.02%)
				height: number,
				html: string,
				provider_name: string,
				provider_url: string,
				thumbnail_height?: number, // 498557/498953 (99.92%)
				thumbnail_url?: string, // 498557/498953 (99.92%)
				thumbnail_width?: number, // 498557/498953 (99.92%)
				title?: string, // 498874/498953 (99.98%)
				type: "video",
				version: "1.0",
				width: number,
			}, // 498953/775660 (64.33%)
			reddit_video?: {
				bitrate_kbps: null,
				dash_url: string|null,
				duration: number|null,
				fallback_url: string,
				has_audio: null,
				height: number,
				hls_url: string|null,
				is_gif: boolean,
				scrubber_media_url: string|null,
				transcoding_status: "completed",
				width: number,
			}, // 276707/775660 (35.67%)
			type?: "redgifs.com"|"youtube.com"|"streamable.com"|"tiktok.com"|"vimeo.com"|"odysee.com"|"medal.tv"|"tenor.com"|"gfycat.com"|"sudomemo.net"|"flickr.com"|"sendvid.com"|"rave.dj", // 498953/775660 (64.33%)
		},
		secure_media_embed: {
			content?: string, // 498953/4336976 (11.50%)
			height?: number, // 498953/4336976 (11.50%)
			media_domain_url?: string, // 498953/4336976 (11.50%)
			scrolling?: boolean, // 498953/4336976 (11.50%)
			width?: number, // 498953/4336976 (11.50%)
		},
		selftext: string,
		selftext_html?: string|null, // 4321316/4336976 (99.64%)
		send_replies: boolean,
		spoiler: boolean,
		stickied: boolean,
		subreddit: string,
		subreddit_id: string,
		subreddit_name_prefixed: string,
		subreddit_subscribers: number,
		subreddit_type: "public"|"user"|"restricted"|"archived",
		suggested_sort: null|"qa"|"confidence"|"new"|"top"|"old"|"controversial"|"live"|"random",
		thumbnail: string,
		thumbnail_height: number|null,
		thumbnail_width: number|null,
		title: string,
		top_awarded_type: null,
		total_awards_received: number,
		treatment_tags: [],
		ups: number,
		upvote_ratio: number,
		url: string,
		url_overridden_by_dest?: string, // 2961818/4336976 (68.29%)
		user_reports: [],
		view_count: null,
		visited: boolean,
		wls: null|number,
	}[], // 4336976/40414265 (10.73%)
	discussion_type: null,
	distinguished: null|"moderator"|"admin",
	domain: string,
	downs: number,
	edited: boolean|number,
	gallery_data?: {
		items: {
			caption?: string, // 181779/21393986 (0.85%)
			id: number,
			is_deleted: boolean,
			media_id: string,
		}[],
	}, // 5120045/40414265 (12.67%)
	gilded: number,
	gildings: {
	},
	hidden: boolean,
	hide_score: boolean,
	id: string,
	is_created_from_ads_ui: boolean,
	is_crosspostable: boolean,
	is_gallery?: boolean, // 5120045/40414265 (12.67%)
	is_meta: boolean,
	is_original_content: boolean,
	is_reddit_media_domain: boolean,
	is_robot_indexable: boolean,
	is_self: boolean,
	is_video: boolean,
	likes: null,
	link_flair_background_color: string,
	link_flair_css_class: null,
	link_flair_richtext: {
		a?: string, // 1580615/9514123 (16.61%)
		e: "text"|"emoji",
		t?: string, // 7933508/9514123 (83.39%)
		u?: string, // 1580615/9514123 (16.61%)
	}[],
	link_flair_template_id?: string, // 18910380/40414265 (46.79%)
	link_flair_text: null|string,
	link_flair_text_color: "dark"|"light",
	link_flair_type: "text"|"richtext",
	locked: boolean,
	media: null|{
		oembed?: {
			author_name?: string, // 611559/2496262 (24.50%)
			author_url?: string, // 611592/2496262 (24.50%)
			height: number,
			html: string,
			provider_name: string,
			provider_url: string,
			thumbnail_height?: number, // 2493974/2496262 (99.91%)
			thumbnail_url?: string, // 2493974/2496262 (99.91%)
			thumbnail_width?: number, // 2493974/2496262 (99.91%)
			title?: string, // 2495763/2496262 (99.98%)
			type: "video",
			version: "1.0",
			width: number,
		}, // 2496262/4157463 (60.04%)
		reddit_video?: {
			bitrate_kbps: null,
			dash_url: string|null,
			duration: number|null,
			fallback_url: string,
			has_audio: null,
			height: number,
			hls_url: string|null,
			is_gif: boolean,
			scrubber_media_url: string|null,
			transcoding_status: "completed",
			width: number,
		}, // 1661201/4157463 (39.96%)
		type?: string, // 2496262/4157463 (60.04%)
	},
	media_embed: {
		content?: string, // 2461879/40414265 (6.09%)
		height?: number, // 2461879/40414265 (6.09%)
		scrolling?: boolean, // 2461879/40414265 (6.09%)
		width?: number, // 2461879/40414265 (6.09%)
	},
	media_metadata?: {
		[key: string]: {
			dashUrl?: string|null, // 16163/21806513 (0.07%)
			e: "Image"|"AnimatedImage"|"RedditVideo",
			hlsUrl?: string|null, // 16163/21806513 (0.07%)
			id: string,
			isGif?: boolean, // 16163/21806513 (0.07%)
			m?: "image/jpeg"|"image/png"|"image/gif"|"image/jpg"|"image/webp", // 21790350/21806513 (99.93%)
			p?: {
				u: string,
				x: number,
				y: number,
			}[], // 21790350/21806513 (99.93%)
			s?: {
				gif?: string, // 483531/21790350 (2.22%)
				u?: string|null, // 21306819/21790350 (97.78%)
				x: number|null,
				y: number|null,
			}, // 21790350/21806513 (99.93%)
			status: "valid"|"unprocessed"|"failed",
			x?: number|null, // 16163/21806513 (0.07%)
			y?: number|null, // 16163/21806513 (0.07%)
		},
	}, // 5375214/40414265 (13.30%)
	media_only: boolean,
	mod_note: null,
	mod_reason_by: null,
	mod_reason_title: null,
	mod_reports: [],
	name: string,
	no_follow: boolean,
	num_comments: number,
	num_crossposts: number,
	num_reports: null,
	outbound_link?: {
		created: null,
		expiration: null|number,
		url: string|null,
	}, // 25416439/40414265 (62.89%)
	over_18: boolean,
	permalink: string,
	pinned: boolean,
	poll_data?: {
		is_prediction: boolean,
		options: {
			id: string,
			text: string,
		}[],
		prediction_status: null,
		resolved_option_id: null,
		total_stake_amount: null,
		total_vote_count: number|null,
		tournament_id: null,
		user_selection: null,
		user_won_amount: null,
		vote_updates_remained: null,
		voting_end_timestamp: number,
	}, // 45646/40414265 (0.11%)
	post_hint?: "image"|"link"|"rich:video"|"hosted:video"|"video", // 20406727/40414265 (50.49%)
	preview?: {
		enabled?: boolean, // 15803505/15803973 (100.00%)
		images: {
			id: string,
			resolutions: {
				height: number,
				url: string,
				width: number,
			}[],
			source: {
				height: number,
				url: string,
				width: number,
			},
			variants: {
				nsfw?: {
					resolutions: {
						height: number,
						url: string,
						width: number,
					}[],
					source: {
						height: number,
						url: string,
						width: number,
					},
				}, // 6401761/15803973 (40.51%)
				obfuscated?: {
					resolutions: {
						height: number,
						url: string,
						width: number,
					}[],
					source: {
						height: number,
						url: string,
						width: number,
					},
				}, // 6401761/15803973 (40.51%)
			},
		}[],
		reddit_video_preview?: {
			bitrate_kbps: null,
			dash_url: string,
			duration: number,
			fallback_url: string,
			has_audio: boolean|null,
			height: number,
			hls_url: string,
			is_gif: boolean,
			scrubber_media_url: string,
			transcoding_status: "completed",
			width: number,
		}, // 2026917/15803973 (12.83%)
	}, // 15803973/40414265 (39.10%)
	pwls: null|number,
	quarantine: boolean,
	removal_reason: null,
	removed_by: null,
	removed_by_category: null|"reddit"|"moderator"|"automod_filtered"|"content_takedown"|"author"|"deleted"|"community_ops",
	report_reasons: null,
	retrieved_on: number,
	saved: boolean,
	score: number,
	secure_media: null|{
		oembed?: {
			author_name?: string, // 611559/2496262 (24.50%)
			author_url?: string, // 611592/2496262 (24.50%)
			height: number,
			html: string,
			provider_name: string,
			provider_url: string,
			thumbnail_height?: number, // 2493974/2496262 (99.91%)
			thumbnail_url?: string, // 2493974/2496262 (99.91%)
			thumbnail_width?: number, // 2493974/2496262 (99.91%)
			title?: string, // 2495763/2496262 (99.98%)
			type: "video",
			version: "1.0",
			width: number,
		}, // 2496262/4157463 (60.04%)
		reddit_video?: {
			bitrate_kbps: null,
			dash_url: string|null,
			duration: number|null,
			fallback_url: string,
			has_audio: null,
			height: number,
			hls_url: string|null,
			is_gif: boolean,
			scrubber_media_url: string|null,
			transcoding_status: "completed",
			width: number,
		}, // 1661201/4157463 (39.96%)
		type?: string, // 2496262/4157463 (60.04%)
	},
	secure_media_embed: {
		content?: string, // 2461879/40414265 (6.09%)
		height?: number, // 2461879/40414265 (6.09%)
		media_domain_url?: string, // 2461879/40414265 (6.09%)
		scrolling?: boolean, // 2461879/40414265 (6.09%)
		width?: number, // 2461879/40414265 (6.09%)
	},
	selftext: string,
	send_replies: boolean,
	spoiler: boolean,
	stickied: boolean,
	subreddit: string,
	subreddit_id: string,
	subreddit_name_prefixed: string,
	subreddit_subscribers: number,
	subreddit_type: "public"|"user"|"restricted",
	suggested_sort: null|"qa"|"new"|"confidence"|"top"|"old"|"live"|"controversial"|"random",
	thumbnail: string,
	thumbnail_height: null|number,
	thumbnail_width: null|number,
	title: string,
	top_awarded_type: null,
	total_awards_received: number,
	treatment_tags: [],
	ups: number,
	upvote_ratio: number,
	url: string,
	url_overridden_by_dest?: string, // 25416439/40414265 (62.89%)
	user_reports: [],
	view_count: null,
	visited: boolean,
	wls: null|number,
}