'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { Pagination } from '@/components/ui/Pagination';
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
      <h2 className="display text-3xl">Comments</h2>
      <Query of={comments}>
        {({ items, total }) => (
          <>
            {items.length === 0 && <p className="text-lg text-muted">No comments yet</p>}
            <ul className="divide-y divide-line">
              {items.map(({ slug, name, avatar, comment, createdAt }) => (
                <li key={slug} className="flex gap-4 py-6 first:pt-0">
                  <Avatar src={avatar} name={name} />
                  <div className="min-w-0">
                    <p className="font-medium">{name}</p>
                    <p className="mb-2 text-sm text-muted">{formatDate(createdAt)}</p>
                    <p className="leading-relaxed break-words">{comment}</p>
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
    <form onSubmit={submit} className="max-w-xl space-y-4">
      <TextField label="Name" name="name" defaultValue={user.fullName} maxLength={100} required />
      <TextArea label="Comment" name="comment" maxLength={2000} required />
      <Button type="submit" disabled={isLoading}>
        Send comment
      </Button>
    </form>
  );
}
