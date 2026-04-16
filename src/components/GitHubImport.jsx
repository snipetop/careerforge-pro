import React, {useState} from 'react'

export default function GitHubImport({onImport}){
  const [user,setUser] = useState('')
  const [repos,setRepos] = useState([])
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')

  async function fetchRepos(){
    if(!user){
      setError('Enter GitHub username')
      return
    }
    setLoading(true)
    setError('')
    setRepos([])
    try{
      const res = await fetch(`https://api.github.com/users/${user}/repos`)
      if(!res.ok){
        throw new Error('User not found')
      }
      const data = await res.json()
      if(!Array.isArray(data)){
        throw new Error('Invalid data')
      }
      const sliced = data.slice(0, 6)
      setRepos(sliced)
      if(onImport){
        const mapped = sliced.map(repo => ({
          name: repo.name,
          description: repo.description || 'No description',
          link: repo.html_url,
        }))
        onImport(mapped)
      }
    }catch(e){
      console.error(e)
      setError('Failed to fetch repositories')
    }finally{setLoading(false)}
  }

  return (
    <div>
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <input
            value={user}
            onChange={e=>setUser(e.target.value)}
            placeholder="GitHub username"
            className="px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
          />
          <button
            onClick={fetchRepos}
            disabled={loading}
            className="px-3 py-2 bg-primary-600 rounded-md"
          >
            {loading ? 'Importing...' : 'Import'}
          </button>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
      <div className="mt-3 grid grid-cols-1 gap-2">
        {repos.map((r,i) => (
          <div key={i} className="p-3 bg-slate-800 rounded">
            {r.name}
          </div>
        ))}
      </div>
    </div>
  )
}
