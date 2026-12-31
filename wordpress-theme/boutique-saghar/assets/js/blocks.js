(function (blocks, element, blockEditor, components, serverSideRender) {
  var el = element.createElement;
  var InspectorControls = blockEditor.InspectorControls;
  var PanelBody = components.PanelBody;
  var TextControl = components.TextControl;
  var RangeControl = components.RangeControl;
  var SSR = serverSideRender;

  blocks.registerBlockType('boutique-saghar/amazing-offers', {
    title: 'پیشنهادهای شگفت‌انگیز بوتیک ساغر',
    icon: 'tag',
    category: 'boutique-saghar',
    attributes: {
      title: { type: 'string', default: 'پیشنهادهای شگفت‌انگیز امروز' },
      limit: { type: 'number', default: 6 }
    },
    edit: function (props) {
      return el(
        element.Fragment,
        {},
        el(
          InspectorControls,
          {},
          el(
            PanelBody,
            { title: 'تنظیمات پیشنهاد شگفت‌انگیز', initialOpen: true },
            el(TextControl, {
              label: 'عنوان بخش',
              value: props.attributes.title,
              onChange: function (v) { props.setAttributes({ title: v }); }
            }),
            el(RangeControl, {
              label: 'تعداد محصولات',
              value: props.attributes.limit,
              onChange: function (v) { props.setAttributes({ limit: v }); },
              min: 2,
              max: 12
            })
          )
        ),
        el(SSR, { block: 'boutique-saghar/amazing-offers', attributes: props.attributes })
      );
    },
    save: function () { return null; }
  });

  blocks.registerBlockType('boutique-saghar/category-showcase', {
    title: 'دسته‌بندی‌های برگزیده بوتیک ساغر',
    icon: 'grid-view',
    category: 'boutique-saghar',
    attributes: {
      title: { type: 'string', default: 'دسته‌بندی‌های برگزیده' },
      limit: { type: 'number', default: 8 }
    },
    edit: function (props) {
      return el(
        element.Fragment,
        {},
        el(
          InspectorControls,
          {},
          el(
            PanelBody,
            { title: 'تنظیمات نمایش دسته‌بندی‌ها', initialOpen: true },
            el(TextControl, {
              label: 'عنوان بخش',
              value: props.attributes.title,
              onChange: function (v) { props.setAttributes({ title: v }); }
            }),
            el(RangeControl, {
              label: 'تعداد دسته‌بندی‌ها',
              value: props.attributes.limit,
              onChange: function (v) { props.setAttributes({ limit: v }); },
              min: 2,
              max: 16
            })
          )
        ),
        el(SSR, { block: 'boutique-saghar/category-showcase', attributes: props.attributes })
      );
    },
    save: function () { return null; }
  });

  blocks.registerBlockType('boutique-saghar/trust-seals', {
    title: 'ویژگی‌های ارسال و ضمانت بوتیک ساغر',
    icon: 'shield',
    category: 'boutique-saghar',
    attributes: {
      postLabel: { type: 'string', default: 'ارسال با پست پیشتاز به سراسر کشور' },
      tipaxLabel: { type: 'string', default: 'ارسال سریع تیپاکس (پس‌کرایه)' }
    },
    edit: function (props) {
      return el(
        element.Fragment,
        {},
        el(
          InspectorControls,
          {},
          el(
            PanelBody,
            { title: 'تنظیمات روش‌های ارسال', initialOpen: true },
            el(TextControl, {
              label: 'متن پست پیشتاز',
              value: props.attributes.postLabel,
              onChange: function (v) { props.setAttributes({ postLabel: v }); }
            }),
            el(TextControl, {
              label: 'متن تیپاکس',
              value: props.attributes.tipaxLabel,
              onChange: function (v) { props.setAttributes({ tipaxLabel: v }); }
            })
          )
        ),
        el(SSR, { block: 'boutique-saghar/trust-seals', attributes: props.attributes })
      );
    },
    save: function () { return null; }
  });
})(
  window.wp.blocks,
  window.wp.element,
  window.wp.blockEditor,
  window.wp.components,
  window.wp.serverSideRender
);
