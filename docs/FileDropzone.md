# FileDropzone Component

A comprehensive file upload component built with react-dropzone and your file API. It provides drag & drop functionality, file preview, download, and management features.

## Features

- **Drag & Drop Upload**: Intuitive drag and drop interface
- **File Type Validation**: Restrict uploads to specific file types
- **File Size Limits**: Set maximum file size limits
- **File Preview**: Preview images directly in the component
- **File Download**: Download uploaded files
- **File Metadata**: Display file information (name, size, type)
- **TanStack Query Integration**: Efficient caching and state management
- **Authentication**: Uses session tokens for secure uploads

## Usage

```tsx
import FileDropzone from "@/components/FileDropzone";

function MyComponent() {
  const [fileId, setFileId] = useState<string | null>(null);

  return (
    <FileDropzone
      fileId={fileId}
      onFileChange={setFileId}
      acceptedFileTypes={["image/*", "application/pdf"]}
      maxFileSize={10 * 1024 * 1024} // 10MB
    />
  );
}
```

## Props

| Prop                | Type                               | Default    | Description                                                 |
| ------------------- | ---------------------------------- | ---------- | ----------------------------------------------------------- |
| `fileId`            | `string \| null`                   | -          | Current file ID to display                                  |
| `onFileChange`      | `(fileId: string \| null) => void` | -          | Callback when file changes                                  |
| `acceptedFileTypes` | `string[]`                         | `[]`       | Allowed MIME types (e.g., `["image/*", "application/pdf"]`) |
| `maxFileSize`       | `number`                           | `10485760` | Maximum file size in bytes (default 10MB)                   |
| `multiple`          | `boolean`                          | `false`    | Allow multiple file selection                               |
| `className`         | `string`                           | -          | Additional CSS classes                                      |

## Examples

### Image Upload Only

```tsx
<FileDropzone
  fileId={fileId}
  onFileChange={setFileId}
  acceptedFileTypes={["image/*"]}
  maxFileSize={5 * 1024 * 1024} // 5MB
/>
```

### PDF Upload Only

```tsx
<FileDropzone
  fileId={fileId}
  onFileChange={setFileId}
  acceptedFileTypes={["application/pdf"]}
  maxFileSize={20 * 1024 * 1024} // 20MB
/>
```

### Any File Type

```tsx
<FileDropzone
  fileId={fileId}
  onFileChange={setFileId}
  maxFileSize={50 * 1024 * 1024} // 50MB
/>
```

## File API Integration

The component integrates with your `fileApi` service:

- **Upload**: `fileApi.uploadFile(file)`
- **Download**: `fileApi.downloadFile(fileId)`
- **Metadata**: `fileApi.getFileById(fileId)`
- **Delete**: `fileApi.deleteFile(fileId)`

## Features in Detail

### Upload Process

1. User drops or selects a file
2. File is validated against type and size restrictions
3. File is uploaded using `fileApi.uploadFile()`
4. File ID is returned and passed to `onFileChange`
5. Component displays file metadata and preview

### File Display

- Shows file icon (image icon for images, file icon for others)
- Displays file name, size, and content type
- Provides action buttons for preview, download, and delete

### Image Preview

- Automatically detects image files
- Provides preview button for images
- Opens modal with full-size image preview

### Error Handling

- Validates file types and sizes
- Shows upload progress and loading states
- Handles API errors gracefully

## Dependencies

- `react-dropzone`: File drag & drop functionality
- `@tanstack/react-query`: Data fetching and caching
- `next-auth/react`: Authentication
- `lucide-react`: Icons
- Your custom UI components (`Button`, `Card`, etc.)

## Styling

The component uses Tailwind CSS classes and is fully customizable. It integrates with your existing design system through the shadcn/ui components.

## Performance

- Uses TanStack Query for efficient caching
- Prevents unnecessary re-downloads of file data
- Optimized for large files with proper loading states
- Background cache invalidation for real-time updates

## Security

- Integrates with your authentication system
- Uses session tokens for secure API calls
- Validates file types on the client side
- Server-side validation should still be implemented
