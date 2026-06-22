import React from "react";

export default function Toolbar
({ onPlayMovie, onUploadImage,onChangeStatus }) {
  return (
    <div>
      <button onClick={onPlayMovie}>Play Movies</button>
      <button onClick={onUploadImage}>Uploaded movie image</button>
    <button
    onClick={()=>{
        onChangeStatus("Completed")
    }}
    
    >Send Status</button>
    </div>
  );
}
