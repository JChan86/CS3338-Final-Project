-- Proposed schema from SDD v4, for local infrastructure demonstration.
-- Creating tables does NOT imply a functional registration or segmentation system.
CREATE TABLE IF NOT EXISTS users (
  user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS observations (
  observation_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  sequence_group_id VARCHAR(36),
  source_type VARCHAR(20) NOT NULL,
  filename VARCHAR(255) NOT NULL,
  file_path TEXT NOT NULL,
  observed_at TIMESTAMP,
  processing_ms INTEGER,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS filament_tracks (
  track_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  track_label VARCHAR(50),
  dominant_chirality VARCHAR(50),
  first_seen_at TIMESTAMP,
  last_seen_at TIMESTAMP,
  frame_count INTEGER,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS filament_masks (
  mask_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  observation_id UUID NOT NULL REFERENCES observations(observation_id) ON DELETE CASCADE,
  track_id UUID REFERENCES filament_tracks(track_id) ON DELETE SET NULL,
  instance_index INTEGER NOT NULL,
  confidence_score REAL,
  pixel_area INTEGER,
  spine_length_px INTEGER,
  barb_count INTEGER,
  frame_chirality VARCHAR(50),
  bounding_box JSONB,
  polygon_coords JSONB,
  spine_coords JSONB
);

-- Proposed alert storage; no scientific detection is implemented.
CREATE TABLE IF NOT EXISTS eruption_alerts (
  alert_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  observation_id UUID NOT NULL REFERENCES observations(observation_id) ON DELETE CASCADE,
  track_id UUID NOT NULL REFERENCES filament_tracks(track_id) ON DELETE CASCADE,
  severity VARCHAR(30),
  area_drop_percentage REAL CHECK (area_drop_percentage BETWEEN 0 AND 100),
  coronagraph_urls JSONB,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
