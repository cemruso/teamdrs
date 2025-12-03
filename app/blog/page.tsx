import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'About',
  description: 'Read our latest thoughts on AI and technology.',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">About</h1>
      <BlogPosts />
    </section>
  )
}
