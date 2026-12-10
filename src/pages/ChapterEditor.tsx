import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenuToggle,
  IonPage,
  IonPopover,
  IonText,
  IonToolbar,
  useIonAlert,
  useIonRouter,
} from '@ionic/react';
import { caretBack, caretForward, ellipsisVertical, list, removeOutline } from 'ionicons/icons';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Markdown } from '@tiptap/markdown';
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useState, type CSSProperties } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import './ChapterEditor.css';
import { db } from '../db';
import { formatDate } from '../models';
import { GUIDE_ID } from '../data/guide';
import OraclesMenu from '../components/OraclesMenu';

const ChapterEditor: React.FC = () => {
  const { id = '', chapterId = '' } = useParams<{ id: string; chapterId: string }>();
  const chapter = useLiveQuery(() => db.chapters.get(chapterId), [chapterId]);
  const chapters = useLiveQuery(() => db.chapters.where('storyId').equals(id).sortBy('order'), [id]) ?? [];
  // Numéro tiré de la place du chapitre dans le journal, comme dans la liste des chapitres
  const chapterNumber = chapters.findIndex((c) => c.id === chapterId) + 1;
  const previous = chapters[chapterNumber - 2];
  const next = chapters[chapterNumber];
  const router = useIonRouter();

  // Remplace la page actuelle : la flèche retour ramène au journal, pas au chapitre précédent
  const goToChapter = (targetId: string, direction: 'back' | 'forward') => {
    router.push(`/stories/${id}/chapters/${targetId}`, direction, 'replace');
  };

  // Id propre à chaque chapitre : plusieurs pages de chapitre peuvent coexister pendant la navigation
  const optionsId = `chapter-options-${chapterId}`;

  const [presentAlert] = useIonAlert();

  const deleteChapter = async () => {
    await db.chapters.delete(chapterId);
    router.push(`/stories/${id}`, 'back', 'pop');
  };

  const confirmDelete = () => {
    presentAlert({
      header: 'Supprimer ce chapitre ?',
      message: 'Cette action est définitive.',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        { text: 'Supprimer', role: 'destructive', handler: deleteChapter },
      ],
    });
  };

  // Lecture par défaut, édition quand l'URL contient ?edit
  const [searchParams] = useSearchParams();
  // Le guide est en lecture seule : jamais d'édition ni de menu d'options
  const readOnly = id === GUIDE_ID;
  const [isEditing, setIsEditing] = useState(searchParams.has('edit') && !readOnly);

  // Sur mobile, le clavier recouvre la page sans la réduire. En édition, la page prend donc
  // la position et la taille de la zone réellement visible (visualViewport) : les outils restent
  // juste au-dessus du clavier et le texte défile au-dessus d'eux
  const [pageStyle, setPageStyle] = useState<CSSProperties>();
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!isEditing || !viewport) return;
    const update = () => setPageStyle({ top: viewport.offsetTop, height: viewport.height, bottom: 'auto' });
    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
      setPageStyle(undefined);
    };
  }, [isEditing]);

  const editor = useEditor(
    {
      extensions: [StarterKit, Markdown],
      content: chapter?.content ?? '',
      contentType: 'markdown',
      // Correcteur et majuscules automatiques du navigateur et du clavier mobile
      editorProps: { attributes: { spellcheck: 'true', autocorrect: 'on', autocapitalize: 'sentences' } },
      editable: isEditing,
      // Redessine la page à chaque changement de sélection : les outils actifs restent à jour
      shouldRerenderOnTransaction: true,
      autofocus: isEditing ? 'end' : false,
      // Chaque modification est enregistrée en Markdown dans la base
      onUpdate: ({ editor }) => {
        db.chapters.update(chapterId, { content: editor.getMarkdown(), updatedAt: Date.now() });
      },
    },
    // L'éditeur est recréé quand le chapitre est chargé ou quand on change de mode
    [chapter?.id, isEditing]
  );

  // Insère une citation, avec l'origine en dernière ligne si elle est fournie,
  // suivie d'un paragraphe vide pour que le curseur sorte de la citation
  const insertOracle = (text: string, source?: string) => {
    const lines = source ? [text, source] : [text];
    editor
      .chain()
      .focus()
      .insertContent([
        {
          type: 'blockquote',
          content: lines.map((line) => ({ type: 'paragraph', content: [{ type: 'text', text: line }] })),
        },
        { type: 'paragraph' },
      ])
      .run();
  };

  const wordCount = editor.getText().split(/\s+/).filter(Boolean).length;

  const tools = [
    { label: 'Titre 1', content: 'H1', active: editor.isActive('heading', { level: 1 }), run: () => editor.chain().focus().toggleHeading({ level: 1 }).run() },
    { label: 'Titre 2', content: 'H2', active: editor.isActive('heading', { level: 2 }), run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
    { label: 'Gras', content: <b>B</b>, active: editor.isActive('bold'), run: () => editor.chain().focus().toggleBold().run() },
    { label: 'Italique', content: <i>I</i>, active: editor.isActive('italic'), run: () => editor.chain().focus().toggleItalic().run() },
    { label: 'Barré', content: <s>S</s>, active: editor.isActive('strike'), run: () => editor.chain().focus().toggleStrike().run() },
    { label: 'Liste à puces', content: <IonIcon icon={list} />, active: editor.isActive('bulletList'), run: () => editor.chain().focus().toggleBulletList().run() },
    { label: 'Liste numérotée', content: '1.', active: editor.isActive('orderedList'), run: () => editor.chain().focus().toggleOrderedList().run() },
    { label: 'Citation', content: '❝', active: editor.isActive('blockquote'), run: () => editor.chain().focus().toggleBlockquote().run() },
    { label: 'Séparateur', content: <IonIcon icon={removeOutline} />, run: () => editor.chain().focus().setHorizontalRule().run() },
  ];

  return (
    <IonPage style={pageStyle}>
      {/* Insertion possible uniquement en mode édition */}
      <OraclesMenu
        contentId="chapter-content"
        onInsert={isEditing ? insertOracle : undefined}
      />
      <IonHeader className="ion-no-border">
        <IonToolbar className="detail-toolbar">
          <IonButtons slot="start">
            <IonBackButton defaultHref={`/stories/${id}`} text="" icon={caretBack} />
          </IonButtons>
          {!readOnly && (
            <>
              <IonButtons slot="end">
                <IonButton id={optionsId} aria-label="Plus d'options" color="dark">
                  <IonIcon slot="icon-only" icon={ellipsisVertical} />
                </IonButton>
              </IonButtons>
              <IonPopover className="options-menu" trigger={optionsId} dismissOnSelect>
                <IonList lines="none">
                  {!isEditing && (
                    <IonItem button detail={false} onClick={() => setIsEditing(true)}>
                      <IonLabel>Éditer</IonLabel>
                    </IonItem>
                  )}
                  <IonItem button detail={false} onClick={confirmDelete}>
                    <IonLabel>Supprimer</IonLabel>
                  </IonItem>
                  <IonItem>
                    <IonText className="indications">
                      {wordCount.toLocaleString('fr-FR')} mot{wordCount > 1 ? 's' : ''}
                    </IonText>
                  </IonItem>
                </IonList>
              </IonPopover>
            </>
          )}
        </IonToolbar>
      </IonHeader>

      {/* Toujours affiché : le menu des oracles a besoin de le trouver dès son ouverture */}
      <IonContent id="chapter-content" className="ion-padding reading-content">
        {chapter && (
          <>
            <p className="indications chapter-date">{!readOnly && formatDate(chapter.updatedAt)}</p>
            {isEditing ? (
              <h1 className="chapter-heading">
                <input
                  className="chapter-title"
                  defaultValue={chapter.title}
                  placeholder="Sans titre"
                  spellCheck
                  autoCorrect="on"
                  autoCapitalize="sentences"
                  onChange={(e) => db.chapters.update(chapterId, { title: e.target.value, updatedAt: Date.now() })}
                />
              </h1>
            ) : (
              <h1 className="chapter-heading">{chapter.title}</h1>
            )}
            <EditorContent editor={editor} />
          </>
        )}
      </IonContent>

      {!isEditing && (
        <IonFooter className="ion-no-border">
          <div className="chapter-nav">
            {previous && (
              <IonButton fill="clear" onClick={() => goToChapter(previous.id, 'back')}>
                <IonIcon slot="start" icon={caretBack} />
                précédent
              </IonButton>
            )}
            {next && (
              <IonButton fill="clear" className="chapter-nav-next" onClick={() => goToChapter(next.id, 'forward')}>
                suivant
                <IonIcon slot="end" icon={caretForward} />
              </IonButton>
            )}
          </div>
        </IonFooter>
      )}

      {isEditing && (
        <IonFooter className="ion-no-border">
          <div className="oracle-row">
            <IonMenuToggle menu="oracles" autoHide={false}>
              <IonButton className="button-primary">Demander aux oracles</IonButton>
            </IonMenuToggle>
          </div>
          <div className="editor-tools">
            {tools.map((tool) => (
              <IonButton
                key={tool.label}
                fill="clear"
                className={tool.active ? 'tool-active' : undefined}
                aria-label={tool.label}
                onClick={tool.run}
              >
                {tool.content}
              </IonButton>
            ))}
          </div>
        </IonFooter>
      )}
    </IonPage>
  );
};

export default ChapterEditor;
