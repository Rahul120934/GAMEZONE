Here's the detailed design for **GameZone**:

---

## 🎨 Brand Identity

**Color Palette**

- Primary: Deep Navy `#0F0E17`
- Accent: Electric Purple `#7B2FBE`
- Highlight: Neon Green `#00FF87`
- Surface: Dark Gray `#1C1B29`
- Text Primary: White `#FFFFFF`
- Text Secondary: Muted Gray `#A0A0B2`

**Typography**

- Headlines: **Rajdhani** or **Bebas Neue** — bold, gamer-feel
- Body: **Inter** — clean and readable
- Code/tags: **JetBrains Mono** — for game tags and stats

**Tone & Feel**

- Dark mode by default (light mode optional)
- Neon accents on interactive elements
- Subtle glow effects on hover states
- Feels like Discord × TikTok × Twitch

---

## 📐 Layout Structure

**Global Shell**

- Left sidebar (desktop) — navigation links
- Top bar (mobile) — logo + search + avatar
- Main content area — center feed or page content
- Right panel (desktop) — trending, suggested users, active chat rooms

---

## 🖥️ Screen-by-Screen Design

---

### 1. Landing / Home Feed

- Full-width dark background
- Vertical scrollable clip feed in the center (similar to TikTok)
- Each clip card contains:
  - Video player (autoplay, muted by default)
  - Game tag pill (e.g. "Valorant 🔴") top-left corner
  - Username + avatar bottom-left
  - Like, Comment, Share buttons stacked on the right side
  - Clip title overlaid at the bottom with a gradient fade
- Sticky top bar with: Logo | Search | Upload button | Notifications bell | Avatar

---

### 2. Navigation Sidebar (Desktop)

- Logo at the top
- Nav items with icons: Home, Explore, Tutorials, Chats, Leaderboard, Profile
- Active state: neon green left border + highlighted background
- Collapsed to icon-only on smaller screens
- Bottom: Settings gear + logout

---

### 3. Explore / Discovery Page

- Search bar prominent at the top
- Two tabs: **Clips** | **Tutorials**
- Filter row below tabs: Game title, Genre, Platform, Difficulty (for tutorials)
- Masonry grid of clip thumbnails or tutorial cards
- Each card shows: thumbnail, title, game tag, author, view count, like count
- Trending section on the right rail with top 5 clips of the week

---

### 4. Clip Detail Page

- Large video player at the top (16:9)
- Below player: title, game tag, platform tag, date posted
- Author row: avatar + username + follow button
- Like / Comment / Share / Bookmark action bar
- Comments section below — threaded, with nested replies
- Right sidebar: "More from this user" + "Similar clips" recommendations

---

### 5. Tutorials Page

- Card grid layout (3 columns desktop, 1 column mobile)
- Each tutorial card shows:
  - Thumbnail or game cover art
  - Title
  - Game tag + difficulty badge (color coded: green = Beginner, yellow = Intermediate, red = Pro)
  - Author avatar + name
  - Bookmark icon top-right
- Sort by: Newest | Most Viewed | Top Rated

---

### 6. Tutorial Detail Page

- Hero banner with game art
- Title + meta (game, difficulty, platform, author, date)
- Step-by-step content in a structured readable format
- Embedded clips or screenshots within steps
- Rating widget (1–5 stars) at the bottom
- Related tutorials in a horizontal scroll row

---

### 7. Chat Page

- Left panel: list of chat rooms (grouped by game title)
- Active room highlighted with accent color
- Main area: message thread, Twitch-style
  - Colored usernames
  - Game emoji reactions inline
  - Pinned message at the top of the room
- Bottom input bar: text field + emoji picker + send button
- Right panel: list of online users in the room with their avatar + status dot

---

### 8. User Profile Page

- Banner image across the top (customizable)
- Avatar overlapping the banner (centered or left-aligned)
- Display name + username + bio
- Stats row: Clips Posted | Tutorials | Followers | Following
- Favorite games shown as tag pills
- Tab switcher below: **Clips** | **Tutorials** | **Liked**
- Content grid populates based on active tab
- Follow / Message buttons top-right

---

### 9. Upload Page

- Drag-and-drop zone for clip or tutorial thumbnail
- Form fields: Title, Description, Game tag (searchable dropdown), Platform, Content type (Clip / Tutorial)
- For tutorials: a step builder (add step → title + text + optional image/clip)
- Preview panel on the right showing how it will look on the feed
- Submit + Save Draft buttons at the bottom

---

### 10. Notifications Page

- Chronological list of notifications
- Types: new follower, like on clip, comment, mention in chat, new tutorial from followed user
- Unread items have a subtle neon green left border
- Mark all as read button at the top

---

## 📱 Mobile Design Notes

- Bottom navigation bar replaces the sidebar: Home, Explore, Upload (+), Chat, Profile
- Upload button is a large centered circle (like Instagram)
- Clip feed is full-screen vertical scroll
- Chat rooms accessible via a sheet that slides up from bottom
- All cards are single column, touch-friendly tap targets

---

## ✨ Micro-interactions & Details

- Hovering a clip card lifts it slightly with a shadow glow
- Like button bursts with a particle animation on tap
- Game tag pills glow on hover with their game's brand color
- Following someone triggers a neon green checkmark animation
- Unread notification badge pulses gently on the bell icon

---

Want me to now break this into a **component list**, create a **wireframe**, or jump into **building one of these screens**?
