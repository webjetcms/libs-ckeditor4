/*
	Author	: Michael Janea (www.michaeljanea.com)
	Author  : Christoph M. Becker (3-magi.net)
	Version	: 1.3
*/

CKEDITOR.plugins.add('fontawesome', {
    requires: 'widget',
    icons: 'fontawesome',
    /** List only shipped translations so CKEditor falls back to English for other locales. */
    lang: 'en,cs,sk',
    init: function(editor) {
        editor.widgets.add('FontAwesome', {
            button: editor.lang.fontawesome.insert,
            template: '<span class="" style=""></span>',
            dialog: 'fontawesomeDialog',
            allowedContent: 'span(!fa){style}',
            draggable: false,
            upcast: function(element) {
                //WebJET console.log("upcast, element=", element);
                return (element.name == 'span' || element.name == 'i') &&
                       (element.hasClass('fa-stack-2x') == false) &&
                       (element.hasClass('fa') || element.hasClass('fas') || element.hasClass('far') || element.hasClass('fal') || element.hasClass('fad') || element.hasClass('fab'));
            },
            init: function() {
                //console.log("init, element=", this.element, "parent=", this.element.parentElement);
                this.element.getParent().addClass("cke_widget_fontawesome");
                this.setData('color', this.element.getStyle('color'));
                this.setData('size', this.element.getStyle('font-size'));
            },
            data: function() {
                // CKEditor's widget API applies the class map. Only update styles owned by the dialog.
                var size = this.data.size;
                if (/^\d+(?:\.\d+)?$/.test(size)) size += 'px';
                if (this.data.color) this.element.setStyle('color', this.data.color);
                else this.element.removeStyle('color');
                if (size) this.element.setStyle('font-size', size);
                else this.element.removeStyle('font-size');
            }
        });
        if (typeof CKEDITOR.hasFA == "undefined") {
            //console.log("Appending dialog and FA styles");
            CKEDITOR.dialog.add('fontawesomeDialog', this.path + 'dialogs/fontawesome.js');
            var editorFontAwesomeCssPath = editor.config.editorFontAwesomeCssPath;
            if (typeof editorFontAwesomeCssPath != "undefined" && editorFontAwesomeCssPath != null && editorFontAwesomeCssPath != "") {
                var paths = editorFontAwesomeCssPath.split(/,|\r?\n/);
                for (var i = 0; i < paths.length; i++) {
                    CKEDITOR.document.appendStyleSheet(paths[i]);
                }
            }
            CKEDITOR.document.appendStyleSheet(CKEDITOR.getUrl(CKEDITOR.plugins.getPath('fontawesome') + 'fontawesome.css'));
            CKEDITOR.hasFA = true;
        }
    }
});
