config.initpage = function(gridNode){
    Request.loadJS('/public/data/RuleData.js');
		var grid = gridNode.page;
		var event = gridNode.event;
    
    	grid.on('beforeedit', function(e) {
            var fyj_pd_state = e.record.get('fyj_product_pd__fyj_pd_state');
            if (e.field == 'fyj_product_pd__fyj_sales_user') {
                if (fyj_pd_state == '2'){
                    return false;
                }
            }
            
            if (e.field == 'fyj_product_pd__fyj_house_name') {
                if (fyj_pd_state == '2'){
                    return false;
                }
            }
            
            if (e.field == 'fyj_product_pd__fyj_memo') {
                if (fyj_pd_state == '2'){
                    return false;
                }
            }
            
            if (e.field == 'fyj_product_pd__fyj_pd_date') {
                if (fyj_pd_state == '2'){
                    return false;
                }
            }
        });
};
config.eventcfg = {
    createDet: function(){
        var self = this
        var records = self.grid.getSelectionModel().getSelections();
        if (!JxUtil.selected(records)) return; 
        //设置请求的参数
        var params = 'funid=fyj_product_pd&eventcode=createDet';
        for (var i = 0; i < records.length; i++) {
            var pd_code = records[i].get('fyj_product_pd__fyj_pd_code');
            var state = records[i].get('fyj_product_pd__fyj_pd_state');
            if (state == '3') {
                JxHint.alert('['+pd_code+']'+jx.project.tip94);//该盘点单已盘点完成！
                return;
            }
            params += '&keyids='+records[i].get('fyj_product_pd__fyj_pd_id'); 
        }
        var endcall = function() {
            self.grid.getStore().reload();
        }
        //发送请求
        Request.postRequest(params, endcall);
    },
    scanStart: function(){
        var self = this;
        var records = self.grid.getSelectionModel().getSelections();
        if (!JxUtil.selected(records)) return; 
        //设置请求的参数
        var params = 'funid=fyj_product_pd&eventcode=scanStart';
        for (var i = 0; i < records.length; i++) { 
            var audit = records[0].get('fyj_product_pd__fyj_auditing');
            if (audit == '1') {
                JxHint.alert(jx.project.tip95);//该盘点记录已经提交！
                return;
            }
            var state = records[0].get('fyj_product_pd__fyj_pd_state');
            if (state == '3') {
                JxHint.alert(jx.project.tip96);//该盘点单已完成！
                return;
            }
            var keyid = records[0].get(self.define.pkcol);
            params += '&keyid=' + keyid ;
        }
        Request.postRequest(params, function(){
            //重新加载数据
            self.grid.getStore().reload();
        });
	}
}