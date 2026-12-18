import { GITHUB_USERNAME, labels, profile, projectNotes } from "../data"
import { Reveal } from "./motion"

type Repo = {
  name:string; description:string|null; url:string; homepageUrl:string|null
  stargazerCount:number
}
const query = `query Pins($login: String!) {
  user(login: $login) {
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes { ... on Repository { name description url homepageUrl stargazerCount } }
    }
  }
}`

async function pins():Promise<Repo[]|null>{
  const token=process.env.GITHUB_TOKEN
  if(!token)return null
  try {
    const response=await fetch("https://api.github.com/graphql",{
      method:"POST", headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},
      body:JSON.stringify({query,variables:{login:GITHUB_USERNAME}}),
      next:{revalidate:3600},signal:AbortSignal.timeout(8000)
    })
    if(!response.ok)return null
    const result=await response.json()
    const nodes=result.data?.user?.pinnedItems?.nodes
    return !result.errors && Array.isArray(nodes)?nodes.filter(Boolean):null
  } catch {return null}
}

export default async function Projects(){
  const repos=await pins()
  return <>
    {repos?.length?<div className="grid gap-5 md:grid-cols-2">
      {repos.map((repo,i)=><Reveal key={repo.url} delay={i*.065}>
        <article className="card flex h-full flex-col gap-5">
          <div className="flex justify-between gap-2">
            <h3 className="break-all">{repo.name}</h3>
            <span className="shrink-0 font-mono" aria-label={repo.stargazerCount+" stars"}>☆ {repo.stargazerCount}</span>
          </div>
          <p className="grow">{projectNotes[repo.name.toLowerCase()] ?? repo.description}</p>
          <div className="flex gap-5"><a target="_blank" rel="noopener noreferrer" href={repo.url}>{labels.repo} ↗</a>
            {!/^gluco[-_ ]?pulse[-_ ]?ai$/i.test(repo.name) && repo.homepageUrl && /^https?:\/\//i.test(repo.homepageUrl)&&<a target="_blank" rel="noopener noreferrer" href={repo.homepageUrl}>{labels.live} ↗</a>}
          </div>
        </article>
      </Reveal>)}
    </div>:<p>{repos?labels.empty:labels.fallback}</p>}
    <a target="_blank" rel="noopener noreferrer" className="mt-6 inline-block" href={profile.github}>{labels.all} ↗</a>
  </>
}
