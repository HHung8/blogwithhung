import { useEffect } from 'react'

const SITE = 'WithHHung'

/** Đặt tiêu đề tab trình duyệt. */
export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} – ${SITE}` : SITE
  }, [title])
}