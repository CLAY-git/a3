config.eventcfg = {

	reloadPlan: function() { 
        
        var self = this;
		var myform = this.form;
		var fyj_plan_id = myform.get("fyj_material_plan__fyj_plan_id");
        var params = 'funid=fyj_material_plan&fyj_plan_id='+ fyj_plan_id +'&pagetype=form&eventcode=reloadPlan';

        var endcall = function(data) {
			//重新加载数据
			var subps = self.page.subgrids;
			if (subps == null || subps.length == 0) return true;
            for (var i = 0; i < subps.length; i++) {
                var subgrid = subps[i].getComponent(0);
                subgrid.getStore().reload();
            }
		};
	    //发送请求
		Request.postRequest(params, endcall);
        
    }

};