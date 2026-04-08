## **panel_spec.md**

### **Required Files**

```text
/panels/<panel-id>/
  panel.tsx
  manifest.json
  actions.ts
  README.md
```

### **Optional Files**

```text
events.ts
server.ts
styles.css
```

### **Manifest Schema (v1)**

```json
{
  "id": "string",
  "name": "string",
  "description": "string",

  "inputs": ["string"],
  "outputs": ["string"],

  "actions": [
    { "name": "string", "description": "string" }
  ],

  "events": {
    "emits": ["string"],
    "listens": ["string"]
  },

  "layout": {
    "defaultSize": "small | medium | large",
    "dock": "left | right | bottom | center"
  },

  "backend": {
    "enabled": true
  }
}
```