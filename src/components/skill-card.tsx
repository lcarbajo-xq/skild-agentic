import { Link } from "@tanstack/react-router";
import {
	ArrowBigUpIcon,
	ArrowUpIcon,
	ArrowUpRightIcon,
	BookmarkIcon,
	CheckIcon,
	CopyIcon,
	MessageSquareIcon,
} from "lucide-react";
import { useState } from "react";

export const SkillCard = ({
	authorEmail,
	title,
	description,
	slug,
	category,
	installCommand,
	createdAt,
	authorId,
}: SkillRecord) => {
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(installCommand);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	};
	return (
		<article className="skill-card">
			<Link
				to="/skills"
				aria-label={`Open ${title}`}
				tabIndex={-1}
				className="overlay"
			/>

			<div className="chrome">
				<div className="chrome-bar">
					<div className="lights">
						<div className="light red" />
						<div className="light amber" />
						<div className="light green" />
					</div>
					<div className="host">registry.sh</div>
				</div>
			</div>

			<div className="body">
				<div className="meta">
					<div className="author">
						<img src="/logo512.png" alt="author avatar" className="avatar" />
						<div className="author-copy">
							<p>Louie</p>
							<p>
								{createdAt
									? new Date(createdAt as string).toLocaleDateString()
									: "Unknown date"}
							</p>
						</div>
					</div>
					<p className="category">{category}</p>
				</div>
				<div className="summary">
					<Link to={`/skills/${slug}`} className="title-link">
						<h3>{title}</h3>
					</Link>

					<p>{description}</p>
				</div>

				<div className="command">
					<div className="command-copy">
						<span>{">_"}</span>
						<p>{installCommand}</p>
					</div>
					<button
						type="button"
						className="copy"
						onClick={handleCopy}
						aria-label={`Copy install command to clipboard`}
					>
						{copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
					</button>
				</div>
				<div className="footer">
					<div className="stats">
						<button className="upvote" type="button" disabled>
							<ArrowBigUpIcon size={16} fill="currentColor" />
							<span>12</span>
						</button>

						<div className="comments">
							<MessageSquareIcon size={16} />
							<span>{authorEmail ? 1 : 0}</span>
						</div>
					</div>

					<div className="actions">
						<Link to="/skills" className="open" title={`Open ${title}`}>
							<span>Open</span>
							<ArrowUpRightIcon size={16} />
						</Link>

						<button
							type="button"
							className="save"
							aria-label="Saved state"
							disabled
						>
							<BookmarkIcon size={16} />
						</button>
					</div>
				</div>
			</div>
		</article>
	);
};
