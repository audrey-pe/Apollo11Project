
import { useEffect, useRef, useState } from 'react'
import './App.css'

interface Annotation {
  id: number
  recordingName: string
  startTime: number
  endTime: number | null
  title: string
  comment: string
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

function App() {
  const [backendStatus, setBackendStatus] = useState('Connecting...')
  const [recordings, setRecordings] = useState<string[]>([])
  const [recordingsStatus, setRecordingsStatus] = useState('Loading recordings...')
  const [selectedRecording, setSelectedRecording] = useState<string | null>(null)

  const [annotations, setAnnotations] = useState<Annotation[]>([])
  const [annotationTitle, setAnnotationTitle] = useState('')
  const [annotationComment, setAnnotationComment] = useState('')
  const [annotationStart, setAnnotationStart] = useState(0)
  const [annotationEnd, setAnnotationEnd] = useState<number | null>(null)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [zoom, setZoom] = useState(1)

  const audioUrl = selectedRecording
    ? `https://archive.org/download/Apollo11Audio/${encodeURIComponent(selectedRecording)}`
    : ''

  // Check backend connection and load recordings
  useEffect(() => {
    fetch('http://localhost:8080/api/test')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Backend unavailable')
        }
        return response.text()
      })
      .then(() => setBackendStatus('Connected'))
      .catch(() => setBackendStatus('Disconnected'))

    fetch('http://localhost:8080/api/recordings')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load recordings')
        }
        return response.json()
      })
      .then((data: string[]) => {
        setRecordings(data)
        setRecordingsStatus('')

        if (data.length > 0) {
            setSelectedRecording(data[0])
        }
      })
      .catch(() => {
        setRecordingsStatus('Unable to load recordings.')
      })
  }, [])

  // Load annotations when the selected recording changes
  useEffect(() => {
    if (!selectedRecording) {
      setAnnotations([])
      return
    }

    fetch(`http://localhost:8080/api/annotations?recordingName=${encodeURIComponent(selectedRecording)}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load annotations')
        }
        return response.json()
      })
      .then((data: Annotation[]) => {
          console.log(data)
        setAnnotations(data)
      })
      .catch((error) => {
        console.error(error)
        setAnnotations([])
      })
  }, [selectedRecording])

  // Select an annotation
 const handleAnnotationClick = (annotation: Annotation) => {
   setAnnotationTitle(annotation.title || '')
   setAnnotationComment(annotation.comment || '')
   setAnnotationStart(annotation.startTime)
   setAnnotationEnd(annotation.endTime)

   if (audioRef.current) {
       audioRef.current.currentTime = annotation.startTime
     }
 }

  // Create a new annotation
  const handleCreateAnnotation = () => {
    if (!selectedRecording || !annotationTitle.trim()) {
      return
    }

    fetch('http://localhost:8080/api/annotations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        recordingName: selectedRecording,
        startTime: annotationStart,
        endTime: annotationEnd,
        title: annotationTitle,
        comment: annotationComment,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to create annotation')
        }
        return response.json()
      })
      .then((newAnnotation: Annotation) => {
        setAnnotations((previousAnnotations) => [
          ...previousAnnotations,
          newAnnotation,
        ])

        setAnnotationTitle('')
        setAnnotationComment('')
        setAnnotationStart(0)
        setAnnotationEnd(null)
      })
      .catch((error) => {
        console.error(error)
      })
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-icon">◉</span>
          <div>
            <h1>Apollo 11</h1>
            <span className="subtitle">Audio Archive Explorer</span>
          </div>
        </div>

        <div className="connection">
          <span className={`status-dot ${backendStatus === 'Connected' ? 'online' : ''}`} />
          Backend: {backendStatus}
        </div>
      </header>

      <main className="main">
        <section className="intro">
          <p className="eyebrow">MISSION ARCHIVE · 1969</p>
          <h2>Explore the Apollo 11<br />mission audio archives.</h2>
        </section>

        <div className="workspace">
          <section className="recordings panel">
            <div className="panel-heading">
              <div>
                <h3>Recordings</h3>
                <p>{recordings.length} audio recordings available</p>
              </div>
            </div>

            <div className="recording-list">
              {recordingsStatus ? (
                <div className="empty-state">
                  <h4>{recordingsStatus}</h4>
                </div>
              ) : (
                recordings.map((recording) => (
                  <div
                    className={`recording-item ${selectedRecording === recording ? 'selected' : ''}`}
                    key={recording}
                    onClick={() => setSelectedRecording(recording)}
                  >
                    <span className="recording-icon">♫</span>
                    <span>{recording}</span>
                  </div>
                ))
              )}
            </div>
          </section>


<section className="player panel">
  <div className="panel-heading">
    <div>
      <h3>Audio player</h3>
    </div>
  </div>

  <div className="player-placeholder">
    {!selectedRecording ? (
      <>
        <div className="audio-icon">♫</div>
        <h4>Select a recording</h4>
        <p>Choose an audio file to start listening.</p>
      </>
    ) : (
      <>
        <h4>{selectedRecording}</h4>
        <audio
          ref={audioRef}
          controls
          preload="metadata"
          src={audioUrl}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        >
          Your browser does not support audio playback.
        </audio>
      </>
    )}
  </div>

  {duration > 0 && (
    <div className="timeline mt-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <strong>Timeline</strong>

        <div>
          <button
            className="btn btn-sm btn-outline-secondary me-2"
            onClick={() => setZoom(Math.max(1, zoom / 2))}
            disabled={zoom === 1}
          >
            -
          </button>

          <span>{zoom}x</span>

          <button
            className="btn btn-sm btn-outline-secondary ms-2"
            onClick={() => setZoom(Math.min(8, zoom * 2))}
            disabled={zoom === 8}
          >
            +
          </button>
        </div>
      </div>

      <div className="d-flex justify-content-between mb-1">
        <small>{formatTime(currentTime)}</small>
        <small>{formatTime(duration)}</small>
      </div>

      <div style={{ overflowX: 'auto', width: '100%' }}>
        <div
          style={{
            width: `${zoom * 100}%`,
            height: '35px',
            position: 'relative',
            backgroundColor: '#e9ecef',
            cursor: 'pointer',
          }}
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect()
            const position = (event.clientX - rect.left) / rect.width

            if (audioRef.current) {
              audioRef.current.currentTime = position * duration
            }
          }}
        >
          <div
            style={{
              width: `${(currentTime / duration) * 100}%`,
              height: '100%',
              backgroundColor: '#b6d4fe',
              pointerEvents: 'none',
            }}
          />

          {annotations.map((annotation) => (
            <button
              key={annotation.id}
              type="button"
              title={annotation.title}
              onClick={(event) => {
                event.stopPropagation()
                handleAnnotationClick(annotation)
              }}
              style={{
                position: 'absolute',
                left: `${(annotation.startTime / duration) * 100}%`,
                top: '0',
                height: '100%',
                width: '4px',
                padding: 0,
                border: 0,
                backgroundColor: '#dc3545',
                cursor: 'pointer',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )}
</section>
        </div>

        <section className="annotations panel">
          <div className="panel-heading"/>

          <div className="annotation-form">
            <h4>New annotation</h4>

            <input
              className="form-control mb-2"
              type="text"
              placeholder="Title"
              value={annotationTitle}
              onChange={(event) => setAnnotationTitle(event.target.value)}
            />

            <textarea
              className="form-control mb-2"
              placeholder="Comment"
              value={annotationComment}
              onChange={(event) => setAnnotationComment(event.target.value)}
            />

            <div className="mb-3">
              <label className="form-label">Start time (seconds)</label>
              <input
                className="form-control"
                type="number"
                min="0"
                value={annotationStart}
                onChange={(event) => setAnnotationStart(Number(event.target.value))}
              />
            </div>

            <button
              className="btn btn-primary"
              onClick={handleCreateAnnotation}
              disabled={!selectedRecording || !annotationTitle.trim()}
            >
              Save annotation
            </button>
          </div>

          <div className="annotation-list list-group mt-3">
            {annotations.length === 0 ? (
              <div className="annotation-empty">
                No annotations for this recording yet.
              </div>
            ) : (
              annotations.map((annotation) => (
                <button
                  type="button"
                  className="list-group-item list-group-item-action text-start"
                  key={annotation.id}
                  onClick={() => {
                    handleAnnotationClick(annotation)
                  }}
                >
                  <strong>{annotation.title}</strong>
                  <p className="mb-1">{annotation.comment}</p>
                  <small className="text-muted">
                    {formatTime(annotation.startTime)}
                    {annotation.endTime !== null &&
                      ` - ${formatTime(annotation.endTime)}`}
                  </small>
                </button>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
