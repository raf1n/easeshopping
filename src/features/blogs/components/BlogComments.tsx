'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { Pagination } from '@/components/ui/Pagination';
import { Picture } from '@/components/ui/Picture';
import { Query } from '@/components/ui/Query';
import type { SessionUser } from '@/features/auth/sessionSlice';
import { useUser } from '@/features/auth/useUser';
import { formatDate } from '@/lib/format';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { useAddBlogCommentMutation, useGetBlogCommentsQuery } from '../blogsApi';

const COMMENTS_PER_PAGE = 10;

export function BlogComments({ blogSlug }: { blogSlug: string }) {
  const pathname = usePathname();
  const user = useUser();
  const [page, setPage] = useState(0);
  const comments = useGetBlogCommentsQuery({ blogSlug, page, limit: COMMENTS_PER_PAGE });

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Comments</h2>
      <Query of={comments}>
        {({ items, total }) => (
          <>
            {items.length === 0 && <p className="bg-white p-6 text-muted">No comments yet.</p>}
            <ul className="space-y-3">
              {items.map(({ slug, name, avatar, comment, createdAt }) => (
                <li key={slug} className="flex gap-4 bg-white p-6">
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-full">
                    <Picture src={avatar} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium">{name}</p>
                    <p className="mb-2 text-xs text-muted">{formatDate(createdAt)}</p>
                    <p className="leading-7 break-words">{comment}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Pagination page={page} pageSize={COMMENTS_PER_PAGE} total={total} onChange={setPage} />
          </>
        )}
      </Query>
      {user ? (
        <CommentForm blogSlug={blogSlug} user={user} />
      ) : (
        <p>
          <Link href={`/login?next=${encodeURIComponent(pathname)}`} className="font-semibold underline">
            Log in
          </Link>{' '}
          to write a comment.
        </p>
      )}
    </section>
  );
}

function CommentForm({ blogSlug, user }: { blogSlug: string; user: SessionUser }) {
  const [addComment, { isLoading }] = useAddBlogCommentMutation();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { name = '', comment = '' } = formValues(form);
    const request = addComment({ blogSlug, name, comment, avatar: user.avatar || undefined }).unwrap();
    if (await notify(request, 'Thank you for your comment')) form.reset();
  };

  return (
    <form onSubmit={submit} className="space-y-4 bg-white p-6">
      <TextField label="Name" name="name" defaultValue={user.fullName} maxLength={100} required />
      <TextArea label="Comment" name="comment" maxLength={2000} required />
      <Button type="submit" disabled={isLoading}>
        Send comment
      </Button>
    </form>
  );
}
