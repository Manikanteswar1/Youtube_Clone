import React from 'react'

export const VideoCard = ({info}) => {
    // if (!info || !info.snippet) return null;
    const {snippet, statistics} = info;
    const {title, channelTitle, publishedAt, thumbnails} = snippet;
  return (
    <div className="p-2 m-2 w-72 shadow-lg">
      <img src={thumbnails.medium.url} alt="thumbnail" className="rounded-lg" />
      <div className="mt-2">
        <p className="font-semibold truncate">{title}</p>
        <p className="text-sm text-gray-600">{channelTitle}</p>
        <p className="text-xs text-gray-500">{publishedAt}</p>
        <p className="text-xs text-gray-500">{statistics?.viewCount} views</p>
      </div>
    </div>
  )
}

export default VideoCard;