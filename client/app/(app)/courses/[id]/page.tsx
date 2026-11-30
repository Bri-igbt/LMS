'use client';

import { DUMMY_USER } from '@/app/assets/assets';
import { useParams, useRouter } from 'next/navigation'
import React, { useState } from 'react'

const page = () => {
  const { id } = useParams<{ id: string }>
  const router = useRouter();
  const { user } = { user: DUMMY_USER as any };

  const [courses, serCourses] = useState();

  return (
    <div></div>
  )
}

export default page