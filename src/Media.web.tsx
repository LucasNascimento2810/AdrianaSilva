import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Note, s, T } from './ui';
import type { Activity } from './catalog';

function storeFile(id: string, blob?: Blob): Promise<Blob | undefined> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('mooo-media-local', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('media');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('media', blob ? 'readwrite' : 'readonly');
      const store = tx.objectStore('media');
      const operation = blob ? store.put(blob, id) : store.get(id);
      tx.oncomplete = () => {
        resolve(blob ?? operation.result);
        db.close();
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
function LocalFile({ id, video }: { id: string; video: boolean }) {
  const [url, show] = useState(''),
    [failed, fail] = useState(false);
  useEffect(() => {
    let active = true,
      src = '';
    storeFile(id)
      .then((file) => {
        if (!active) return;
        if (!file) {
          fail(true);
          return;
        }
        src = URL.createObjectURL(file);
        show(src);
      })
      .catch(() => {
        if (active) fail(true);
      });
    return () => {
      active = false;
      if (src) URL.revokeObjectURL(src);
    };
  }, [id]);
  if (failed) return <Note>Mídia local indisponível. Revise o arquivo no painel.</Note>;
  if (!url) return <Note>Carregando mídia…</Note>;
  const style = { width: '100%', maxHeight: 330, borderRadius: 16, objectFit: 'contain' as const };
  return video ? (
    <video
      controls
      playsInline
      preload="metadata"
      style={style}
      src={url}
      onError={() => fail(true)}
    />
  ) : (
    <img style={style} src={url} alt="Ilustração da atividade" onError={() => fail(true)} />
  );
}
export function LocalMedia({ a }: { a: Activity }) {
  return (
    <>
      {a.localImage && <LocalFile key={a.localImage} id={a.localImage} video={false} />}
      {a.localVideo && <LocalFile key={a.localVideo} id={a.localVideo} video />}
    </>
  );
}
export function MediaInput({ a, change }: { a: Activity; change: (a: Activity) => void }) {
  const [allow, set] = useState(false),
    [error, warn] = useState(''),
    [busy, wait] = useState(false);
  async function choose(file: File | undefined, video: boolean) {
    if (!allow || !file) return;
    if (
      !(video ? ['video/mp4', 'video/webm'] : ['image/jpeg', 'image/png', 'image/webp']).includes(
        file.type,
      ) ||
      file.size > 50 * 1024 ** 2 ||
      !file.size
    ) {
      warn('Use PNG, JPEG, WebP, MP4 ou WebM de até 50 MB.');
      return;
    }
    warn('');
    wait(true);
    try {
      const id = crypto.randomUUID();
      await storeFile(id, file.slice(0, file.size, file.type));
      change(video ? { ...a, video: '', localVideo: id } : { ...a, localImage: id });
    } catch {
      warn('Não foi possível guardar o arquivo no navegador. Verifique o espaço disponível.');
    } finally {
      wait(false);
    }
  }
  return (
    <View style={s.card}>
      <T weight="Extra">Mídias de demonstração</T>
      <Note>
        Arquivos de até 50 MB, somente neste navegador. Use material fictício autorizado, sem
        crianças identificáveis. Desvincular não apaga a cópia local. Para apagar as mídias, limpe
        os dados do site.
      </Note>
      <label style={{ font: '16px Medium', color: '#203F36' }}>
        <input type="checkbox" checked={allow} onChange={(e) => set(e.target.checked)} /> Confirmo a
        autorização de uso e a proteção dos rostos.
      </label>
      {allow &&
        [false, true].map((video) => (
          <label
            key={String(video)}
            style={{ display: 'grid', gap: 6, font: '15px Bold', color: '#203F36' }}
          >
            {video ? 'Vídeo editado' : 'Imagem'}
            <input
              style={{ width: '100%' }}
              type="file"
              disabled={busy}
              accept={video ? 'video/mp4,video/webm' : 'image/png,image/jpeg,image/webp'}
              onChange={(e) => choose(e.target.files?.[0], video)}
            />
          </label>
        ))}
      {!!error && <Note>{error}</Note>}
      <LocalMedia a={a} />
      {a.localImage && (
        <Button
          sub
          title="Desvincular imagem"
          onPress={() => change({ ...a, localImage: undefined })}
        />
      )}
      {a.localVideo && (
        <Button
          sub
          title="Desvincular vídeo"
          onPress={() => change({ ...a, localVideo: undefined })}
        />
      )}
    </View>
  );
}
