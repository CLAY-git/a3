config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;


    event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData)||Ext.isEmpty(retData.data) || retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if(retData.destFunId == 'fyj_work_pick_det'){
            params = 'funid=fyj_work_pick_det&newkeyid='+ newkeyid +'&pagetype=grid&eventcode=upPrice2';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
         if(retData.destFunId == 'fyj_work_replenish_det'){
            params = 'funid=fyj_work_replenish_det&newkeyid='+ newkeyid +'&pagetype=grid&eventcode=upPrice';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
    };