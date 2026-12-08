window.onSpotifyIframeApiReady = (IFrameAPI) => {
  //
};

window.onSpotifyIframeApiReady = (IFrameAPI) => {
  const element = document.getElementById('embed-iframe');
  const options = {
      uri: 'spotify:playlist:7fksaHw2306EA7MiEguWow'
    };
  const callback = (EmbedController) => {};
  IFrameAPI.createController(element, options, callback);
};

