const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

function shrinkWithAlpha(alpha) {
    const canvas = {
        getContext: () => ({
            drawImage() {},
            getImageData: () => ({ data: [0, 0, 0, 255, 0, 0, 0, alpha] })
        }),
        toDataURL: type => type
    };
    class FakeImage {
        width = 2;
        height = 1;
        set src(value) { this.onload() }
    }
    const app = loadApp({ globals: { Image: FakeImage } });
    app.context.document.createElement = () => canvas;
    let result;
    app.context.done = value => { result = value };
    app.run("shrink('data:image/png;base64,AA==', 400, done)");
    return result;
}

test('keeps transparency by encoding as png', () => {
    assert.equal(shrinkWithAlpha(0), 'image/png');
});

test('encodes opaque images as jpeg', () => {
    assert.equal(shrinkWithAlpha(255), 'image/jpeg');
});
