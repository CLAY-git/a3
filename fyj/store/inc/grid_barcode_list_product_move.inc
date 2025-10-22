config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;


    event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData) || retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ',';
        }
        var params = '';
        if(retData.destFunId == 'fyj_order_sn_product_move'){
            params = 'funid=fyj_order_sn_product_move&newkeyid='+ newkeyid + '&table=fyj_product_move_det&main_id=fyj_move_id&pagetype=grid&eventcode=upSrcId';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
                var src_grid = window.grid;
                src_grid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};