const fetch = require('node-fetch')

// Edge function example for Vercel that calls Supabase RPC create_order_from_cart
// Requires environment variable: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (set as Vercel secret)

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send({ error: 'Method not allowed' })
  try{
    const body = req.body
    const SUPABASE_URL = process.env.SUPABASE_URL
    const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY
    if(!SUPABASE_URL || !SERVICE_ROLE) return res.status(500).send({ error: 'Supabase not configured' })

    // Call the RPC endpoint
    const rpcRes = await fetch(`${SUPABASE_URL}/rest/v1/rpc/create_order_from_cart`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apiKey': SERVICE_ROLE,
        'Authorization': `Bearer ${SERVICE_ROLE}`
      },
      body: JSON.stringify(body)
    })

    const data = await rpcRes.json()
    if(!rpcRes.ok) return res.status(rpcRes.status).send({ error: data })
    return res.status(200).send(data)
  }catch(err){
    console.error(err)
    return res.status(500).send({ error: err.message })
  }
}
