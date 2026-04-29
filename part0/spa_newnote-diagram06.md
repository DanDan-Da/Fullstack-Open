sequenceDiagram
    participant browser
    participant server

    Note right of browser: User types a note and clicks "Save"

    Note right of browser: JS intercepts the form submit (preventDefault),
    Note right of browser: adds the note to local state and re-renders immediately

    browser->>server: POST /exampleapp/new_note_spa
    Note right of server: payload: { content: "...", date: "..." }
    activate server
    server-->>browser: 201 Created
    Note left of browser: { message: "note created" }
    deactivate server

    Note right of browser: No redirect;
    Note right of browser: SPA stays on the page

    opt Optional refresh
        browser->>server: GET /exampleapp/data.json
        activate server
        server-->>browser: Updated notes JSON
        deactivate server
        Note right of browser: JS reconciles UI if needed
    end
