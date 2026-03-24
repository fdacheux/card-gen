export default async function PublicProfile({params}: {params: {slug: string}}) {

  const { slug } = await params;
  return (
    <div>Profile for user: {slug} </div>
  )
}