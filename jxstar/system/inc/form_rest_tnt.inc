	config.eventcfg = {
        testRest: function() {
			var keyid = this.getPkField().getValue();
			if (keyid.length == 0) {
				JxHint.alert(jx.event.nosave);
				return;
			}
			
            var params = 'funid=rest_tnt&eventcode=testrest&keyid='+keyid;
			
            //发送请求
			Request.postRequest(params, null);
        }
	};