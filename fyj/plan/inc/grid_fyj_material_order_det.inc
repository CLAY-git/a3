//添加自定义查询按钮
config.toolext = function(node, tbar, extItems){
    if (node.state == '1') return;
	
    var setbottom = function(fyj_det_type){
        var changStore = JxUtil.getButton(tbar, 'changStore');
        var changEntrust = JxUtil.getButton(tbar, 'changEntrust');
        var changWork = JxUtil.getButton(tbar, 'changWork');
        var changPur = JxUtil.getButton(tbar, 'changPur');
        if(fyj_det_type == '1'){
            if (changWork) changWork.setVisible(false);
            if (changStore) changStore.setVisible(true);
            if (changEntrust) changEntrust.setVisible(true);
            if (changPur) changPur.setVisible(true);
        }else if(fyj_det_type == '2'){
            if (changWork) changWork.setVisible(true);
            if (changStore) changStore.setVisible(true);
            if (changEntrust) changEntrust.setVisible(true);
            if (changPur) changPur.setVisible(false);
        }else if(fyj_det_type == '3'){
            if (changWork) changWork.setVisible(true);
            if (changStore) changStore.setVisible(true);
            if (changEntrust) changEntrust.setVisible(false);
            if (changPur) changPur.setVisible(true);
        }else if(fyj_det_type == '4'){
            if (changWork) changWork.setVisible(true);
            if (changStore) changStore.setVisible(false);
            if (changEntrust) changEntrust.setVisible(true);
            if (changPur) changPur.setVisible(true);
        }
    }
    var data = window.planData;
    var qry = function(radio, checked) {
        if (!checked) return;

        var value = radio.initialConfig.value;
        node.page.src_type = value;
        Jxstar.loadData(node.page, {where_sql:'fyj_material_order_det.fyj_plan_id = ? and fyj_material_order_det.fyj_det_type = ?', where_value:data.fyj_plan_id+';'+value, where_type:'string;string', is_query:0});
        setbottom(value);
        
    };
	
    var items = [
        '-', 
        {xtype:'radio', boxLabel:jx.project.tip112+'('+data.work_cnt+')', value:'1', name:'src_type', handler:qry, checked:true},//生产
        {xtype:'radio', boxLabel:jx.project.tip113+'('+data.pur_cnt+')', value:'2', name:'src_type', handler:qry},//采购
        {xtype:'radio', boxLabel:jx.project.tip114+'('+data.entrust_cnt+')', value:'3', name:'src_type', handler:qry},//委外
        {xtype:'radio', boxLabel:jx.project.tip115+'('+data.store_cnt+')', value:'4', name:'src_type', handler:qry},//已有库存
        '-'
    ];
    tbar.insertButton(0, items);

    JxUtil.delay(800, function(){
        Jxstar.loadData(node.page, {where_sql:'fyj_material_order_det.fyj_plan_id = ? and fyj_material_order_det.fyj_det_type = ?', where_value:data.fyj_plan_id+';1', where_type:'string;string', is_query:0});
        setbottom("1");
    });
}; 

config.eventcfg = {
    
    add_plan:function(){
        //var tbar = this.grid.getTopToolbar();
        //console.log(tbar);
        //var id = tbar.items.items[1].id;
        //console.log(Ext.getCmp(id).getEl().dom.parentNode.getElementsByTagName('label')[0].innerHTML)
        //Ext.getCmp(id).getEl().dom.parentNode.getElementsByTagName('label')[0].innerHTML = '111';
        //Ext.getCmp(id).getEl().dom.innerHTML = '1116';
        Ext.Msg.confirm(jx.base.hint, jx.project.tip116, function(btn) {
            if (btn == 'yes') {
                var data = window.planData;
                var params = 'funid=fyj_add_plan&pagetype=editgrid&eventcode=add_plan&fyj_plan_id='+data.fyj_plan_id;
                var endcall = function(data) {
                    
                    var win = window.win;
                    win.close();
                    var grid = window.grid;
                    grid.getStore().reload();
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
        });
        
    },
    //使用库存按钮
    changStore: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        
        var fyj_num = records[0].get('fyj_material_order_det__fyj_num');//执行数量
        var fyj_det_id = records[0].get('fyj_material_order_det__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}
        
        var endcall = function (data) {
            var fyj_det_id = data.fyj_det_id;
            config.eventcfg.set_cnt(self.grid);
            //转库存成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_add_plan&fyj_det_id='+fyj_det_id+'&fyj_num='+text+'&eventcode=changStore';        
        Request.postRequest(params, endcall);
        },null,null,fyj_num);
    },
    //转委外按钮
    changEntrust: function () {
       var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        
        var fyj_num = records[0].get('fyj_material_order_det__fyj_num');//执行数量
        var fyj_det_id = records[0].get('fyj_material_order_det__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}
        
        var endcall = function (data) {
            var fyj_det_id = data.fyj_det_id;
            config.eventcfg.set_cnt(self.grid);
            //转委外成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_add_plan&fyj_det_id='+fyj_det_id+'&fyj_num='+text+'&eventcode=changEntrust';        
        Request.postRequest(params, endcall);
        },null,null,fyj_num);
    },
     //转生产按钮
    changWork: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        
        var fyj_num = records[0].get('fyj_material_order_det__fyj_num');//执行数量
        var fyj_det_id = records[0].get('fyj_material_order_det__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}
        
        var endcall = function (data) {
            var fyj_det_id = data.fyj_det_id;
            config.eventcfg.set_cnt(self.grid);
            //转生产成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_add_plan&fyj_det_id='+fyj_det_id+'&fyj_num='+text+'&eventcode=changWork';        
        Request.postRequest(params, endcall);
        },null,null,fyj_num);
    },
    //转采购按钮
    changPur: function () {
         var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        
        var fyj_num = records[0].get('fyj_material_order_det__fyj_num');//执行数量
        var fyj_det_id = records[0].get('fyj_material_order_det__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}
        
        var endcall = function (data) {
            var fyj_det_id = data.fyj_det_id;
            config.eventcfg.set_cnt(self.grid);
            //转采购成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_add_plan&fyj_det_id='+fyj_det_id+'&fyj_num='+text+'&eventcode=changPur';        
        Request.postRequest(params, endcall);
        },null,null,fyj_num);
    },
    set_cnt:function(grid){
        var planData = window.planData;
        var params = "funid=fyj_add_plan&eventcode=getCnt&fyj_plan_id="+planData.fyj_plan_id;
        var hdcall = function(data){
            window.planData = data;
            var tbar = grid.getTopToolbar();
            console.log(tbar);
            Ext.getCmp(tbar.items.items[1].id).getEl().dom.parentNode.getElementsByTagName('label')[0].innerHTML = jx.project.tip112+'('+data.work_cnt+')';
            Ext.getCmp(tbar.items.items[2].id).getEl().dom.parentNode.getElementsByTagName('label')[0].innerHTML = jx.project.tip113+'('+data.pur_cnt+')';
            Ext.getCmp(tbar.items.items[3].id).getEl().dom.parentNode.getElementsByTagName('label')[0].innerHTML = jx.project.tip114+'('+data.entrust_cnt+')';
            Ext.getCmp(tbar.items.items[4].id).getEl().dom.parentNode.getElementsByTagName('label')[0].innerHTML = jx.project.tip115+'('+data.store_cnt+')';
        }
        Request.postRequest(params, hdcall);
    }

}

