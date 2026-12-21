const CDN = 'https://cdn-bucket.aldrinjariel.dev/photos/';

const photos = [
  'photo_2026-12-16_13-32-43.jpg',
  'photo_2026-12-16_13-33-03.jpg',
  'photo_2026-12-16_13-33-04.jpg',
  'photo_2026-12-16_13-33-06.jpg',
  'photo_2026-12-16_13-33-08.jpg',
  'photo_2026-12-16_13-33-09.jpg',
  'photo_2026-12-16_13-33-10.jpg',
  'photo_2026-12-16_13-33-11.jpg',
  'photo_2026-12-16_13-33-15.jpg',
  'photo_2026-12-16_13-33-16.jpg',
  'photo_2026-12-16_13-33-18.jpg',
  'photo_2026-12-16_13-33-19.jpg',
  'photo_2026-12-16_13-33-20.jpg',
  'photo_2026-12-16_13-33-21.jpg',
  'photo_2026-12-16_13-33-22.jpg',
  'photo_2026-12-16_13-33-24.jpg',
  'photo_2026-12-16_13-33-25.jpg',
  'photo_2026-12-16_13-33-26.jpg',
  'photo_2026-12-16_13-33-27.jpg',
  'photo_2026-12-16_13-33-32.jpg',
  'photo_2026-12-16_13-33-33.jpg',
  'photo_2026-12-16_13-33-34.jpg',
  'photo_2026-12-16_13-33-57.jpg',
  'photo_2026-12-16_13-33-58.jpg',
  'photo_2026-12-16_13-33-59.jpg',
  'photo_2026-12-16_13-34-01.jpg',
  'photo_2026-12-16_13-34-02.jpg',
  'photo_2026-12-16_13-34-04.jpg',
  'photo_2026-12-16_13-34-05.jpg',
];

export default function PhotosPage() {
  const figures = [];
  for (let i = 0; i < photos.length; i++) {
    const src = CDN + photos[i];
    figures.push(
      <figure key={src} style={{ margin: 0 }}>
        <img
          src={src}
          style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }}
        />
      </figure>
    );
  }

  return (
    <>
      <h1>photos</h1>
      <div className="photos-grid">{figures}</div>
    </>
  );
}
