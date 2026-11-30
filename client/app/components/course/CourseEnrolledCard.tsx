import React from 'react'

export interface Lecture {
  _id: string;
  title: string;
  videoUrl: string;
  duration?: string;
  freePreview: boolean;
}

export interface CourseDetailData {

}

const CourseEnrolledCard = () => {
  return (
    <div>CourseEnrolledCard</div>
  )
}

export default CourseEnrolledCard