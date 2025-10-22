config.eventcfg = {
    reloadMaterialPlan: function() {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
  		if (!JxUtil.selectone(records)) return;
        
		var fyj_plan_id = records[0].get('fyj_order_plan__fyj_plan_id');
        var params = 'funid=fyj_order_plan&fyj_plan_id='+ fyj_plan_id +'&pagetype=form&eventcode=reloadMaterialPlan';

        var endcall = function(data) {
			//重新加载数据
			var fyj_plan_id = data.fyj_plan_id;
            if(fyj_plan_id&&fyj_plan_id.length>0){
                var nodeId='fyj_material_plan';
                var pageParam = {
                    pageType: 'grid', 
                    whereSql: 'fyj_material_plan.fyj_plan_id = ?',
                    whereValue: fyj_plan_id,
                    whereType: 'string',
                    showType: 'form'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
	    //发送请求
		Request.postRequest(params, endcall);
       	
	}
}