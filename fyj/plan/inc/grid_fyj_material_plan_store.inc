config.eventcfg = {
    
     //转生产按钮
    changeWork: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var fyj_work_num = records[0].get('fyj_material_plan_store__fyj_work_num');//需求数量
        var fyj_det_id = records[0].get('fyj_material_plan_store__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}   
        var endcall = function (data) {
            self.grid.getStore().reload(); 
            var fyj_det_id = data.fyj_det_id;
            //转库存成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_material_plan_store&fyj_det_id='+fyj_det_id+'&fyj_need_num='+text+'&eventcode=changeWork';        
        Request.postRequest(params, endcall);
        },null,null,fyj_work_num);
    },
    
    //转采购按钮
    changePur: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var fyj_work_num = records[0].get('fyj_material_plan_store__fyj_work_num');//需求数量
        var fyj_det_id = records[0].get('fyj_material_plan_store__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}   
        var endcall = function (data) {
            self.grid.getStore().reload(); 
            var fyj_det_id = data.fyj_det_id;
            //转库存成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_material_plan_store&fyj_det_id='+fyj_det_id+'&fyj_need_num='+text+'&eventcode=changePur';        
        Request.postRequest(params, endcall);
        },null,null,fyj_work_num);
    },
    
    //转委外按钮
    changeEntrust: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var fyj_work_num = records[0].get('fyj_material_plan_store__fyj_work_num');//需求数量
        var fyj_det_id = records[0].get('fyj_material_plan_store__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}   
        var endcall = function (data) {
            self.grid.getStore().reload(); 
            var fyj_det_id = data.fyj_det_id;
            //转库存成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_material_plan_store&fyj_det_id='+fyj_det_id+'&fyj_need_num='+text+'&eventcode=changeEntrust';        
        Request.postRequest(params, endcall);
        },null,null,fyj_work_num);
    }
}