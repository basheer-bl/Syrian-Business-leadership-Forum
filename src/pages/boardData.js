import { useEffect, useState } from 'react'
import { supabase } from '../investor/investorAuth.js'

export function useBoardMembers() {
  const [members, setMembers] = useState([])
  useEffect(() => {
    let active = true
    if (!supabase) return
    supabase
      .from('board_members')
      .select('*')
      .eq('published', true)
      .order('sort_order')
      .then(({ data, error }) => {
        if (active && !error)
          setMembers(
            data.map((member) => ({
              id: member.id,
              nameEn: member.name_en,
              nameAr: member.name_ar,
              roleEn: member.role_en,
              roleAr: member.role_ar,
              photo: member.photo_url,
              visible: true,
            })),
          )
      })
    return () => {
      active = false
    }
  }, [])
  return [members]
}
